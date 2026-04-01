"use client";

import { useState } from "react";
import Link from "next/link";
import { Shield, BarChart3, FileCheck, AlertTriangle, TrendingUp, Clock, ArrowRight, CheckCircle2, Users, Zap, Globe, Lock } from "lucide-react";
import { Header } from "@/components/Header";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/Card";
import { Button } from "@/components/Button";
import { Badge } from "@/components/Badge";
import { seedAudits, seedFindings, calculateAuditStats } from "@/lib/seed-data";

const features = [
  {
    icon: FileCheck,
    title: "Security Audits",
    description: "Comprehensive security assessments with detailed findings and recommendations",
  },
  {
    icon: AlertTriangle,
    title: "Finding Management",
    description: "Track and remediate security findings from discovery to resolution",
  },
  {
    icon: BarChart3,
    title: "Analytics & Reports",
    description: "Real-time dashboards and compliance reports for stakeholders",
  },
  {
    icon: Shield,
    title: "Compliance Ready",
    description: "Built-in frameworks for SOC 2, GDPR, HIPAA, and ISO 27001",
  },
];

const stats = calculateAuditStats(seedAudits, seedFindings);

export default function HomePage() {
  const [email, setEmail] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-b from-secondary-50 to-white dark:from-secondary-950 dark:to-secondary-900">
      <Header />
      
      {/* Hero Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute top-20 -left-20 w-72 h-72 bg-primary-200 dark:bg-primary-900 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute top-40 right-0 w-72 h-72 bg-secondary-200 dark:bg-secondary-900 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-accent-200 dark:bg-accent-900 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse animation-delay-4000"></div>
        
        <div className="text-center max-w-4xl mx-auto relative z-10">
          <Badge variant="info" size="md" className="mb-6 bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-200 border border-primary-200 dark:border-primary-700/50 rounded-full px-4 py-1.5 text-sm font-medium">
            <Lock className="h-4 w-4 mr-1.5" />
            Trusted by security teams worldwide
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-secondary-900 dark:text-white mb-6 leading-tight relative z-10">
            Security Auditing Made{" "}
            <span className="text-primary-600 relative inline-block">
              Simple
              <span className="absolute -bottom-1 left-0 w-full h-1 bg-primary-300 dark:bg-primary-500 rounded-full animate-pulse"></span>
            </span>
          </h1>
          <p className="text-xl text-secondary-600 dark:text-secondary-300 mb-8 max-w-2xl mx-auto relative z-10">
            Streamline your security audits, track findings, and achieve compliance with confidence. 
            The all-in-one platform for modern security teams.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <Button size="lg" className="group bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5">
              Get Started Free
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="px-8 py-4 rounded-xl font-semibold border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white transition-all duration-300 transform hover:-translate-y-0.5 dark:border-primary-400 dark:text-primary-400 dark:hover:bg-primary-400 dark:hover:text-secondary-900">
              Watch Demo
            </Button>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 relative z-10">
            <div className="text-center p-4 bg-white dark:bg-secondary-800/50 backdrop-blur-sm rounded-xl border border-secondary-200 dark:border-secondary-700 shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="text-3xl font-bold text-primary-600 mb-1">{stats.totalAudits}</div>
              <div className="text-sm text-secondary-600 dark:text-secondary-400">Total Audits</div>
            </div>
            <div className="text-center p-4 bg-white dark:bg-secondary-800/50 backdrop-blur-sm rounded-xl border border-secondary-200 dark:border-secondary-700 shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="text-3xl font-bold text-green-600 mb-1">{stats.completedAudits}</div>
              <div className="text-sm text-secondary-600 dark:text-secondary-400">Completed</div>
            </div>
            <div className="text-center p-4 bg-white dark:bg-secondary-800/50 backdrop-blur-sm rounded-xl border border-secondary-200 dark:border-secondary-700 shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="text-3xl font-bold text-yellow-600 mb-1">{stats.totalFindings}</div>
              <div className="text-sm text-secondary-600 dark:text-secondary-400">Findings</div>
            </div>
            <div className="text-center p-4 bg-white dark:bg-secondary-800/50 backdrop-blur-sm rounded-xl border border-secondary-200 dark:border-secondary-700 shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="text-3xl font-bold text-red-600 mb-1">{stats.criticalFindings + stats.highFindings}</div>
              <div className="text-sm text-secondary-600 dark:text-secondary-400">Critical/High</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-20">
        <div className="text-center mb-12 relative z-10">
          <h2 className="text-3xl font-heading font-bold text-secondary-900 dark:text-white mb-4 relative inline-block">
            Everything you need for security audits
            <span className="absolute -bottom-2 left-0 w-1/3 h-1 bg-primary-500 rounded-full mx-auto left-1/2 transform -translate-x-1/2"></span>
          </h2>
          <p className="text-secondary-600 dark:text-secondary-400 max-w-2xl mx-auto text-lg">
            Powerful features to help you manage audits, track findings, and maintain compliance
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {features.map((feature, index) => (
            <Card key={index} hover className="group relative overflow-hidden bg-white dark:bg-secondary-800/50 backdrop-blur-sm border border-secondary-200 dark:border-secondary-700 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 z-10">
              <CardContent className="relative z-10 h-full flex flex-col items-center text-center p-8">
                <div className="h-16 w-16 bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900/30 dark:to-primary-800/30 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                  <feature.icon className="h-8 w-8 text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="text-lg font-heading font-semibold text-secondary-900 dark:text-white mb-2 text-center">
                  {feature.title}
                </h3>
                <p className="text-secondary-600 dark:text-secondary-400 text-center flex-grow">
                  {feature.description}
                </p>
              </CardContent>
              {/* Animated gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary-50 dark:to-primary-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"></div>
            </Card>
          ))}
        </div>
      </section>

      {/* Recent Audits Preview */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-20">
        <div className="flex items-center justify-between mb-8 relative z-10">
          <div className="relative z-10">
            <h2 className="text-3xl font-heading font-bold text-secondary-900 dark:text-white mb-2 relative inline-block">
              Recent Audits
              <span className="absolute -bottom-2 left-0 w-1/3 h-1 bg-primary-500 rounded-full"></span>
            </h2>
            <p className="text-secondary-600 dark:text-secondary-400">
              Latest security audits and their status
            </p>
          </div>
          <Link href="/audits" className="relative z-10">
            <Button variant="outline" className="border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300 dark:border-primary-400 dark:text-primary-400 dark:hover:bg-primary-400 dark:hover:text-secondary-900">
              View All
            </Button>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
          {seedAudits.slice(0, 6).map((audit) => (
            <Card key={audit.id} hover className="relative overflow-hidden bg-white dark:bg-secondary-800/50 backdrop-blur-sm border border-secondary-200 dark:border-secondary-700 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 z-10">
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <CardTitle className="truncate">{audit.title}</CardTitle>
                    <CardDescription className="truncate">{audit.category}</CardDescription>
                  </div>
                  <Badge 
                    variant={audit.priority === "critical" ? "error" : audit.priority === "high" ? "warning" : "info"}
                    size="sm"
                    className="flex-shrink-0 ml-2"
                  >
                    {audit.priority}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <p className="text-secondary-600 dark:text-secondary-400 text-sm mb-4 line-clamp-2 min-h-[3rem]">
                  {audit.description}
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-secondary-100 dark:border-secondary-700">
                  <div className="flex items-center text-sm text-secondary-500 dark:text-secondary-400">
                    <FileCheck className="h-4 w-4 mr-1" />
                    {audit.findings} findings
                  </div>
                  <Badge 
                    variant={audit.status === "completed" ? "success" : audit.status === "in_progress" ? "info" : "warning"}
                    size="sm"
                  >
                    {audit.status.replace("_", " ")}
                  </Badge>
                </div>
              </CardContent>
              {/* Animated gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary-50 dark:to-primary-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"></div>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-20">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-primary-600 to-primary-700 border border-primary-500/30 shadow-2xl z-10">
          {/* Animated background elements */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary-500/20 to-transparent"></div>
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
          <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
          
          <div className="relative z-10 bg-gradient-to-r from-primary-600 to-primary-700 rounded-3xl p-8 md:p-12 text-center py-16">
            <h2 className="text-3xl font-heading font-bold text-white mb-4 relative inline-block">
              Ready to streamline your security audits?
              <span className="absolute -bottom-2 left-0 w-1/3 h-1 bg-white/50 rounded-full mx-auto left-1/2 transform -translate-x-1/2"></span>
            </h2>
            <p className="text-primary-100 mb-8 max-w-2xl mx-auto text-lg">
              Join hundreds of security teams using SWAFE Audit to manage compliance and security assessments.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-primary-600 hover:bg-secondary-100 px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5">
                Start Free Trial
              </Button>
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/10 px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:-translate-y-0.5">
                Contact Sales
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-secondary-200 dark:border-secondary-700 py-12 relative z-20 bg-white/30 dark:bg-secondary-900/30 backdrop-blur-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="relative z-10">
              <div className="flex items-center space-x-2 mb-4">
                <Shield className="h-8 w-8 text-primary-600" />
                <span className="font-heading font-bold text-secondary-900 dark:text-white text-xl">SWAFE Audit</span>
              </div>
              <p className="text-secondary-600 dark:text-secondary-400 text-sm">
                Professional security audit and compliance management platform.
              </p>
            </div>
            <div className="relative z-10">
              <h4 className="font-heading font-semibold text-secondary-900 dark:text-white mb-4 text-lg">Product</h4>
              <ul className="space-y-2 text-sm text-secondary-600 dark:text-secondary-400">
                <li><Link href="/audits" className="hover:text-primary-600 transition-colors duration-200">Audits</Link></li>
                <li><Link href="/findings" className="hover:text-primary-600 transition-colors duration-200">Findings</Link></li>
                <li><Link href="/reports" className="hover:text-primary-600 transition-colors duration-200">Reports</Link></li>
              </ul>
            </div>
            <div className="relative z-10">
              <h4 className="font-heading font-semibold text-secondary-900 dark:text-white mb-4 text-lg">Company</h4>
              <ul className="space-y-2 text-sm text-secondary-600 dark:text-secondary-400">
                <li><a href="#" className="hover:text-primary-600 transition-colors duration-200">About</a></li>
                <li><a href="#" className="hover:text-primary-600 transition-colors duration-200">Blog</a></li>
                <li><a href="#" className="hover:text-primary-600 transition-colors duration-200">Contact</a></li>
              </ul>
            </div>
            <div className="relative z-10">
              <h4 className="font-heading font-semibold text-secondary-900 dark:text-white mb-4 text-lg">Legal</h4>
              <ul className="space-y-2 text-sm text-secondary-600 dark:text-secondary-400">
                <li><a href="#" className="hover:text-primary-600 transition-colors duration-200">Privacy</a></li>
                <li><a href="#" className="hover:text-primary-600 transition-colors duration-200">Terms</a></li>
                <li><a href="#" className="hover:text-primary-600 transition-colors duration-200">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-secondary-200 dark:border-secondary-700 text-center text-sm text-secondary-600 dark:text-secondary-400 relative z-10">
            © 2026 SWAFE Audit. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}