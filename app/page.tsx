'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Map, 
  TrendingUp, 
  Target, 
  AlertTriangle,
  BarChart3,
  Zap,
  Users,
  MapPin,
  Activity,
  Settings
} from 'lucide-react';

interface MarketData {
  fleetCount: number;
  serviceCount: number;
  opportunityScore: number;
  marketGap: number;
}

interface Territory {
  id: string;
  name: string;
  fleetDensity: number;
  serviceCoverage: number;
  opportunityScore: number;
  coordinates: [number, number];
}

export default function TerritoryCommandCenter() {
  const [selectedTerritory, setSelectedTerritory] = useState<Territory | null>(null);
  const [marketData, setMarketData] = useState<MarketData>({
    fleetCount: 937000,
    serviceCount: 46000,
    opportunityScore: 87,
    marketGap: 23
  });

  // Mock territory data
  const territories: Territory[] = [
    {
      id: 'louisville',
      name: 'Louisville Metro',
      fleetDensity: 92,
      serviceCoverage: 68,
      opportunityScore: 89,
      coordinates: [-85.7585, 38.2527]
    },
    {
      id: 'chicago',
      name: 'Chicago Metro', 
      fleetDensity: 95,
      serviceCoverage: 84,
      opportunityScore: 76,
      coordinates: [-87.6298, 41.8781]
    },
    {
      id: 'atlanta',
      name: 'Atlanta Metro',
      fleetDensity: 88,
      serviceCoverage: 72,
      opportunityScore: 82,
      coordinates: [-84.3880, 33.7490]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <header className="bg-gray-900/50 backdrop-blur-lg border-b border-gray-700/50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg">
                <Map className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Territory Command Center
                </h1>
                <p className="text-gray-400 text-sm">Marketing Intelligence Platform</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <motion.div 
                className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm border border-green-500/30"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Activity className="h-4 w-4 inline mr-1" />
                Live Data
              </motion.div>
              <Settings className="h-6 w-6 text-gray-400 cursor-pointer hover:text-white transition-colors" />
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <motion.div 
            className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-6 border border-gray-700/50"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total Fleets</p>
                <p className="text-2xl font-bold text-white">
                  {marketData.fleetCount.toLocaleString()}
                </p>
              </div>
              <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                <Users className="h-6 w-6 text-cyan-400" />
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-center text-green-400 text-sm">
                <TrendingUp className="h-4 w-4 mr-1" />
                +12% this quarter
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-6 border border-gray-700/50"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Service Centers</p>
                <p className="text-2xl font-bold text-white">
                  {marketData.serviceCount.toLocaleString()}
                </p>
              </div>
              <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center">
                <MapPin className="h-6 w-6 text-orange-400" />
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-center text-green-400 text-sm">
                <TrendingUp className="h-4 w-4 mr-1" />
                +8% this quarter
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-6 border border-gray-700/50"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Opportunity Score</p>
                <p className="text-2xl font-bold text-white">
                  {marketData.opportunityScore}/100
                </p>
              </div>
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                <Target className="h-6 w-6 text-green-400" />
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-center text-green-400 text-sm">
                <Zap className="h-4 w-4 mr-1" />
                High potential
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-6 border border-gray-700/50"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Market Gaps</p>
                <p className="text-2xl font-bold text-white">
                  {marketData.marketGap}
                </p>
              </div>
              <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center">
                <AlertTriangle className="h-6 w-6 text-red-400" />
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-center text-yellow-400 text-sm">
                <BarChart3 className="h-4 w-4 mr-1" />
                Underserved markets
              </div>
            </div>
          </motion.div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Territory Map */}
          <div className="lg:col-span-2">
            <motion.div 
              className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-6 border border-gray-700/50"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white">Territory Heat Map</h2>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-cyan-400 rounded-full"></div>
                    <span className="text-sm text-gray-400">Fleet Density</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-orange-400 rounded-full"></div>
                    <span className="text-sm text-gray-400">Service Coverage</span>
                  </div>
                </div>
              </div>
              
              {/* Mock Map Visualization */}
              <div className="relative h-96 bg-gradient-to-br from-gray-900 to-gray-700 rounded-lg overflow-hidden border border-gray-600/50">
                {/* Mock map background */}
                <div className="absolute inset-0 bg-gray-900">
                  {territories.map((territory) => (
                    <motion.div
                      key={territory.id}
                      className={`absolute w-16 h-16 rounded-full cursor-pointer transition-all duration-200 ${
                        selectedTerritory?.id === territory.id 
                          ? 'ring-4 ring-cyan-400/50 scale-110' 
                          : 'hover:scale-105'
                      }`}
                      style={{
                        left: `${Math.random() * 70 + 15}%`,
                        top: `${Math.random() * 60 + 20}%`,
                        background: `radial-gradient(circle, ${
                          territory.opportunityScore > 85 
                            ? 'rgba(34, 197, 94, 0.8)' 
                            : territory.opportunityScore > 75 
                            ? 'rgba(249, 115, 22, 0.8)'
                            : 'rgba(239, 68, 68, 0.8)'
                        }, transparent)`
                      }}
                      onClick={() => setSelectedTerritory(territory)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <div className="w-full h-full rounded-full bg-gradient-to-br from-cyan-400/80 to-blue-500/80 flex items-center justify-center">
                        <span className="text-white text-xs font-bold">
                          {territory.opportunityScore}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
                
                {/* Map overlay with grid lines */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5"></div>
                <div className="absolute inset-0" style={{
                  backgroundImage: `
                    linear-gradient(rgba(56, 189, 248, 0.1) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(56, 189, 248, 0.1) 1px, transparent 1px)
                  `,
                  backgroundSize: '40px 40px'
                }}></div>
              </div>
            </motion.div>
          </div>

          {/* Territory Details */}
          <div className="space-y-6">
            {/* Market Analysis */}
            <motion.div 
              className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-6 border border-gray-700/50"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h3 className="text-lg font-semibold text-white mb-4">Market Analysis</h3>
              
              {selectedTerritory ? (
                <div className="space-y-4">
                  <div>
                    <h4 className="text-cyan-400 font-medium mb-2">{selectedTerritory.name}</h4>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-400">Fleet Density</span>
                          <span className="text-white">{selectedTerritory.fleetDensity}%</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-cyan-400 to-cyan-500 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${selectedTerritory.fleetDensity}%` }}
                          ></div>
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-400">Service Coverage</span>
                          <span className="text-white">{selectedTerritory.serviceCoverage}%</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-orange-400 to-orange-500 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${selectedTerritory.serviceCoverage}%` }}
                          ></div>
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-400">Opportunity Score</span>
                          <span className="text-white">{selectedTerritory.opportunityScore}/100</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-green-400 to-green-500 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${selectedTerritory.opportunityScore}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <Map className="h-12 w-12 text-gray-600 mx-auto mb-3" />
                  <p className="text-gray-400">Select a territory on the map to view detailed analysis</p>
                </div>
              )}
            </motion.div>

            {/* Quick Actions */}
            <motion.div 
              className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-6 border border-gray-700/50"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:from-cyan-600 hover:to-blue-700 transition-all duration-200">
                  Generate Territory Report
                </button>
                <button className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white py-3 px-4 rounded-lg font-medium hover:from-orange-600 hover:to-red-700 transition-all duration-200">
                  Find Market Gaps
                </button>
                <button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 px-4 rounded-lg font-medium hover:from-green-600 hover:to-emerald-700 transition-all duration-200">
                  Optimize Territories
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}