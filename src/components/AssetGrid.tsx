import React, { useState } from 'react';
import { Check, Download, Trash2 } from 'lucide-react';
import ContextMenu from './ContextMenu';

interface AssetGridProps {
  onSelectionChange?: (count: number) => void;
}

const AssetGrid: React.FC<AssetGridProps> = ({ onSelectionChange }) => {
  const [contextMenuVisible, setContextMenuVisible] = useState(false);
  const [selectedAssets, setSelectedAssets] = useState<Set<number>>(new Set());
  const [hoveredAsset, setHoveredAsset] = useState<number | null>(null);

  const assets = Array.from({ length: 23 }, (_, i) => ({
    id: i + 1,
    placeholder: true
  }));

  const handleAssetClick = (assetId: number) => {
    const newSelected = new Set(selectedAssets);
    if (newSelected.has(assetId)) {
      newSelected.delete(assetId);
    } else {
      newSelected.add(assetId);
    }
    setSelectedAssets(newSelected);
    onSelectionChange?.(newSelected.size);
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenuVisible(true);
  };

  const handleBatchDownload = () => {
    console.log('Batch download:', Array.from(selectedAssets));
  };

  const handleBatchDelete = () => {
    console.log('Batch delete:', Array.from(selectedAssets));
    setSelectedAssets(new Set());
  };

  const clearSelection = () => {
    setSelectedAssets(new Set());
  };

  return (
    <div className="flex h-auto flex-col justify-start items-start shrink-0 self-stretch relative px-5 py-0 max-md:px-5 max-md:py-0 max-sm:px-5 max-sm:py-0">
      {/* Asset Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-1.5 w-full">
        {assets.map((asset) => (
          <div
            key={asset.id}
            className="w-full aspect-square relative leading-none"
            onMouseEnter={() => setHoveredAsset(asset.id)}
            onMouseLeave={() => setHoveredAsset(null)}
          >
            <button
              className={`w-full h-full relative bg-[#CECECE] rounded-md transition-all hover:opacity-80 ${
                selectedAssets.has(asset.id) ? 'ring-2 ring-blue-500' : ''
              }`}
              onClick={() => handleAssetClick(asset.id)}
              onContextMenu={handleContextMenu}
              aria-label={`Asset ${asset.id}`}
            />
            
            {/* Hover Checkbox */}
            {(hoveredAsset === asset.id || selectedAssets.has(asset.id)) && (
              <div className="absolute top-2 right-2">
                <div
                  className={`w-5 h-5 rounded border-2 flex items-center justify-center cursor-pointer transition-all ${
                    selectedAssets.has(asset.id)
                      ? 'bg-blue-500 border-blue-500'
                      : 'bg-white border-gray-300 hover:border-blue-400'
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAssetClick(asset.id);
                  }}
                >
                  {selectedAssets.has(asset.id) && (
                    <Check className="w-3 h-3 text-white" />
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      <ContextMenu
        isVisible={contextMenuVisible}
        onClose={() => setContextMenuVisible(false)}
      />
    </div>
  );
};

export default AssetGrid;
