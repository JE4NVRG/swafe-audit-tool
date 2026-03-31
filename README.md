# Swafe Audit Tool

🔒 **Smart Contract Security Scanner for Code4rena Competitions**

A powerful vulnerability detection tool designed for smart contract auditing competitions like Code4rena.

## Features

- **11 Vulnerability Detectors**: Comprehensive coverage of common smart contract vulnerabilities
- **AST-Based Analysis**: Uses Solidity parser for accurate code analysis
- **Security Score**: 0-100 scoring system based on findings severity
- **REST API**: Easy integration with CI/CD pipelines
- **Batch Scanning**: Analyze multiple contracts simultaneously

## Vulnerability Detectors

| Detector | Severity | Description |
|----------|----------|-------------|
| Reentrancy | High | Detects external calls before state changes |
| Access Control | High | Finds missing authorization checks |
| Arithmetic | Medium | Identifies overflow/underflow risks |
| Unchecked Calls | Medium | Detects low-level calls without validation |
| Timestamp | Low | Flags block.timestamp dependencies |
| Delegatecall | High | Finds unsafe delegatecall usage |
| Selfdestruct | High | Detects unprotected selfdestruct |
| Storage Collision | Medium | Finds proxy storage collision risks |
| Oracle Manipulation | High | Detects price oracle vulnerabilities |
| Flash Loan | Medium | Identifies flash loan attack vectors |
| DoS | Medium | Finds gas exhaustion vulnerabilities |

## Quick Start

```bash
# Install dependencies
npm install

# Run tests
npm test

# Start server
npm start
```

## API Usage

### Scan Single Contract

```bash
curl -X POST http://localhost:3000/scan \
  -H "Content-Type: application/json" \
  -d '{
    "code": "pragma solidity ^0.8.0; contract Test { ... }",
    "filename": "Test.sol"
  }'
```

### Scan Multiple Contracts

```bash
curl -X POST http://localhost:3000/scan/batch \
  -H "Content-Type: application/json" \
  -d '{
    "contracts": [
      { "code": "...", "filename": "Contract1.sol" },
      { "code": "...", "filename": "Contract2.sol" }
    ]
  }'
```

### Response Format

```json
{
  "error": false,
  "filename": "Test.sol",
  "findings": [
    {
      "detectorId": "reentrancy",
      "detectorName": "Reentrancy",
      "detectorSeverity": "high",
      "line": 42,
      "message": "External call before state change",
      "recommendation": "Use Checks-Effects-Interactions pattern"
    }
  ],
  "summary": {
    "total": 1,
    "critical": 0,
    "high": 1,
    "medium": 0,
    "low": 0,
    "info": 0,
    "securityScore": 80
  }
}
```

## Security Score Calculation

- **Critical**: -40 points
- **High**: -20 points
- **Medium**: -10 points
- **Low**: -5 points
- **Info**: -1 point

Minimum score: 0, Maximum: 100

## Deployment

### Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Docker

```bash
docker build -t swafe-audit-tool .
docker run -p 3000:3000 swafe-audit-tool
```

## License

MIT
