import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { RadarChart as RechartsRadar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { GitCompare } from 'lucide-react';

const COLORS = [
  '#10b981', // emerald
  '#3b82f6', // blue
  '#f59e0b', // amber
  '#ec4899', // pink
  '#8b5cf6', // purple
  '#06b6d4', // cyan
];

const CompareDialog = ({ open, onOpenChange, salespersons, skills }) => {
  const [selectedIds, setSelectedIds] = useState([]);

  const toggleSelection = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(sid => sid !== id));
    } else {
      if (selectedIds.length < 4) {
        setSelectedIds([...selectedIds, id]);
      }
    }
  };

  const selectedPersons = salespersons.filter(p => selectedIds.includes(p.id));

  const chartData = skills.map(skill => {
    const dataPoint = { skill: skill.name };
    selectedPersons.forEach(person => {
      dataPoint[person.name] = person.ratings[skill.id] || 0;
    });
    return dataPoint;
  });

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/95 backdrop-blur-sm px-4 py-3 rounded-lg shadow-lg border border-gray-200">
          <p className="font-semibold text-gray-800 mb-2">{payload[0].payload.skill}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }} className="font-medium">
              {entry.name}: {entry.value}/10
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[900px] bg-white max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
              <GitCompare className="w-5 h-5 text-white" />
            </div>
            <div>
              <DialogTitle className="text-2xl font-bold">Comparar Vendedores</DialogTitle>
              <DialogDescription className="text-base mt-1">
                Selecciona hasta 4 vendedores para comparar sus habilidades
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Selection Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {salespersons.map(person => (
              <div 
                key={person.id}
                className={`flex items-center space-x-3 p-4 rounded-xl border-2 transition-all cursor-pointer ${
                  selectedIds.includes(person.id)
                    ? 'border-emerald-500 bg-emerald-50'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
                onClick={() => toggleSelection(person.id)}
              >
                <Checkbox
                  checked={selectedIds.includes(person.id)}
                  onCheckedChange={() => toggleSelection(person.id)}
                  disabled={!selectedIds.includes(person.id) && selectedIds.length >= 4}
                />
                <div className="flex-1">
                  <Label className="text-sm font-semibold text-gray-800 cursor-pointer">
                    {person.name}
                  </Label>
                  <p className="text-xs text-gray-600">{person.position}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Comparison Chart */}
          {selectedPersons.length > 0 && (
            <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-xl p-6 border border-gray-200">
              <h3 className="text-lg font-bold text-gray-800 mb-4">
                Comparación de Habilidades ({selectedPersons.length} {selectedPersons.length === 1 ? 'vendedor' : 'vendedores'})
              </h3>
              <ResponsiveContainer width="100%" height={450}>
                <RechartsRadar data={chartData}>
                  <PolarGrid stroke="#cbd5e1" strokeWidth={1.5} />
                  <PolarAngleAxis 
                    dataKey="skill" 
                    tick={{ fill: '#475569', fontSize: 13, fontWeight: 600 }}
                  />
                  <PolarRadiusAxis 
                    angle={90} 
                    domain={[0, 10]} 
                    tick={{ fill: '#64748b', fontSize: 11 }}
                  />
                  {selectedPersons.map((person, index) => (
                    <Radar
                      key={person.id}
                      name={person.name}
                      dataKey={person.name}
                      stroke={COLORS[index % COLORS.length]}
                      fill={COLORS[index % COLORS.length]}
                      fillOpacity={0.3}
                      strokeWidth={2}
                    />
                  ))}
                  <Legend 
                    wrapperStyle={{ paddingTop: '20px' }}
                    iconType="circle"
                  />
                  <Tooltip content={<CustomTooltip />} />
                </RechartsRadar>
              </ResponsiveContainer>
            </div>
          )}

          {selectedPersons.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <GitCompare className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <p className="text-lg font-medium">Selecciona vendedores para comparar</p>
              <p className="text-sm">Puedes seleccionar hasta 4 vendedores</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CompareDialog;
