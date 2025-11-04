import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { ChainColors } from '../utils/constants';
import type { CryptoAsset } from '../types';

interface PortfolioChartProps {
  data: CryptoAsset[];
  onSegmentClick: (chain: string) => void;
  selectedChain: string;
}

export default function PortfolioChart({ 
  data, 
  onSegmentClick, 
  selectedChain 
}: PortfolioChartProps) {
  // Aggregate data by chain
  const chainData = data.reduce((acc, asset) => {
    const existing = acc.find(item => item.chain === asset.chain);
    if (existing) {
      existing.value += asset.value;
      existing.count += 1;
    } else {
      acc.push({
        chain: asset.chain,
        value: asset.value,
        count: 1
      });
    }
    return acc;
  }, [] as Array<{ chain: string; value: number; count: number }>);

  const handlePieClick = (data: any) => {
    if (data && data.chain) {
      onSegmentClick(data.chain);
    }
  };

  if (chainData.length === 0) {
    return (
      <div className="h-80 flex items-center justify-center text-gray-500">
        No data available for current filters
      </div>
    );
  }

  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chainData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={2}
            dataKey="value"
            onClick={handlePieClick}
            className="cursor-pointer"
          >
            {chainData.map((entry, index) => (
              <Cell 
                key={`cell-${index}`}
                fill={ChainColors[entry.chain] || '#8884d8'}
                stroke={selectedChain === entry.chain ? '#1f2937' : '#fff'}
                strokeWidth={selectedChain === entry.chain ? 3 : 1}
                opacity={selectedChain === 'all' || selectedChain === entry.chain ? 1 : 0.5}
              />
            ))}
          </Pie>
          <Tooltip
            formatter={(value: number) => [
              `$${value.toLocaleString()}`,
              'Total Value'
            ]}
            labelFormatter={(label) => `Chain: ${label}`}
          />
        </PieChart>
      </ResponsiveContainer>
      
      {/* Legend */}
      <div className="mt-4 grid grid-cols-2 gap-2">
        {chainData.map((entry, index) => (
          <div
            key={entry.chain}
            className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-50 cursor-pointer"
            onClick={() => onSegmentClick(entry.chain)}
          >
            <div
              className="w-3 h-3 rounded-full"
              style={{ 
                backgroundColor: ChainColors[entry.chain] || '#8884d8',
                opacity: selectedChain === 'all' || selectedChain === entry.chain ? 1 : 0.5
              }}
            />
            <span className="text-sm font-medium text-gray-700">
              {entry.chain}
            </span>
            <span className="text-sm text-gray-500 ml-auto">
              {entry.count}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}