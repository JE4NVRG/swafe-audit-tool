import express from 'express';
import cors from 'cors';
import * as parser from '@solidity-parser/parser';
import { detectors } from './detectors/index.js';

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

const PORT = process.env.PORT || 3000;

// Scanner de contratos
async function scanContract(sourceCode, filename = 'contract.sol') {
  const findings = [];
  let ast;

  try {
    ast = parser.parse(sourceCode, { loc: true, range: true });
  } catch (err) {
    return {
      error: true,
      message: `Parse error: ${err.message}`,
      findings: []
    };
  }

  // Executar todos os detectores
  for (const detector of detectors) {
    try {
      if (detector.check) {
        const results = detector.check(sourceCode, ast);
        if (results && results.length > 0) {
          findings.push(...results.map(r => ({
            ...r,
            detectorId: detector.id,
            detectorName: detector.name,
            detectorSeverity: detector.severity,
            filename
          })));
        }
      }
    } catch (err) {
      console.error(`Detector ${detector.name || detector.id} failed:`, err.message);
    }
  }

  // Calcular score de segurança (0-100)
  const severityWeights = { critical: 40, high: 20, medium: 10, low: 5, info: 1 };
  const totalDeductions = findings.reduce((sum, f) => {
    const sev = f.severity || f.detectorSeverity || 'low';
    return sum + (severityWeights[sev] || 0);
  }, 0);
  const securityScore = Math.max(0, 100 - Math.min(totalDeductions, 100));

  return {
    error: false,
    filename,
    findings: findings.sort((a, b) => {
      const order = { critical: 0, high: 1, medium: 2, low: 3, info: 4 };
      const sevA = a.severity || a.detectorSeverity || 'low';
      const sevB = b.severity || b.detectorSeverity || 'low';
      return order[sevA] - order[sevB];
    }),
    summary: {
      total: findings.length,
      critical: findings.filter(f => (f.severity || f.detectorSeverity) === 'critical').length,
      high: findings.filter(f => (f.severity || f.detectorSeverity) === 'high').length,
      medium: findings.filter(f => (f.severity || f.detectorSeverity) === 'medium').length,
      low: findings.filter(f => (f.severity || f.detectorSeverity) === 'low').length,
      info: findings.filter(f => (f.severity || f.detectorSeverity) === 'info').length,
      securityScore
    }
  };
}

// API Routes
app.get('/', (req, res) => {
  res.json({
    name: 'Swafe Audit Tool',
    version: '1.0.0',
    description: 'Smart Contract Security Scanner for Code4rena',
    detectors: detectors.length,
    endpoints: {
      'POST /scan': 'Scan a single contract',
      'POST /scan/batch': 'Scan multiple contracts',
      'GET /health': 'Health check'
    }
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.post('/scan', async (req, res) => {
  const { code, filename } = req.body;
  
  if (!code || typeof code !== 'string') {
    return res.status(400).json({ error: 'Missing or invalid code field' });
  }

  const result = await scanContract(code, filename);
  res.json(result);
});

app.post('/scan/batch', async (req, res) => {
  const { contracts } = req.body;
  
  if (!Array.isArray(contracts)) {
    return res.status(400).json({ error: 'contracts must be an array' });
  }

  const results = await Promise.all(
    contracts.map(c => scanContract(c.code, c.filename))
  );

  const allFindings = results.flatMap(r => r.findings);
  const severityWeights = { critical: 40, high: 20, medium: 10, low: 5, info: 1 };
  const totalDeductions = allFindings.reduce((sum, f) => {
    const sev = f.severity || f.detectorSeverity || 'low';
    return sum + (severityWeights[sev] || 0);
  }, 0);
  const securityScore = Math.max(0, 100 - Math.min(totalDeductions, 100));

  res.json({
    contracts: results,
    summary: {
      totalContracts: contracts.length,
      totalFindings: allFindings.length,
      critical: allFindings.filter(f => (f.severity || f.detectorSeverity) === 'critical').length,
      high: allFindings.filter(f => (f.severity || f.detectorSeverity) === 'high').length,
      medium: allFindings.filter(f => (f.severity || f.detectorSeverity) === 'medium').length,
      low: allFindings.filter(f => (f.severity || f.detectorSeverity) === 'low').length,
      info: allFindings.filter(f => (f.severity || f.detectorSeverity) === 'info').length,
      securityScore
    }
  });
});

// Only start server if not in test mode
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`🛡️ Swafe Audit Tool running on port ${PORT}`);
  });
}

export { scanContract };
export default app;
