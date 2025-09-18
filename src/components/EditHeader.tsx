import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Slider } from '@/components/ui/slider';
import { useEditContext } from '@/contexts/EditContext';
import { Undo, Redo, RotateCcw, Download } from 'lucide-react';
export const EditHeader: React.FC = () => {
  const {
    brushSize,
    setBrushSize,
    scaleSize,
    setScaleSize,
    canUndo,
    canRedo,
    undo,
    redo,
    resetToDefault,
    downloadImage,
    historyIndex
  } = useEditContext();
  const navigate = useNavigate();
  return <header className="flex min-h-12 w-full items-center justify-center flex-wrap pl-6 max-md:max-w-full max-md:pl-5">
      <div className="absolute left-6 flex items-center gap-[29px] my-auto">
        <button onClick={() => navigate(-1)} className="border-none bg-transparent p-0 cursor-pointer">
          <img src="https://api.builder.io/api/v1/image/assets/f915d74d55cc4c36a1c9e35fa4651401/5073ff1f416b7423108456e7217fcd58f1127e89?placeholderIfAbsent=true" alt="Logo" className="aspect-[1] object-contain w-6 self-stretch my-auto hover:opacity-75 transition-opacity" />
        </button>
      </div>
      
      <div className="flex items-center justify-center gap-1">
        <div className="flex min-h-[22px] items-center text-xs text-zinc-600 font-normal whitespace-nowrap leading-none pr-[5px]">
          <label className="text-zinc-600">
            Brush
          </label>
        </div>
        <div className="flex flex-col items-stretch justify-center w-[122px]">
          <Slider value={[brushSize]} onValueChange={value => setBrushSize(value[0])} defaultValue={[54]} min={1} max={100} />
        </div>
      </div>
      
      <div className="absolute right-6 flex items-center gap-5 my-auto">
        <div className="self-stretch flex items-center gap-5 my-auto">
          {/* 调试信息 */}
          <div className="text-xs text-gray-500 mr-2">
            Index: {historyIndex} | Can: U:{canUndo?'Y':'N'} R:{canRedo?'Y':'N'}
          </div>
          
          {/* 回退按钮 */}
          <button 
            onClick={() => {
              console.log('Undo button clicked');
              undo();
            }}
            disabled={!canUndo}
            className={`aspect-[1] w-6 self-stretch shrink-0 my-auto rounded-[5px] border-none bg-transparent p-0 cursor-pointer transition-opacity ${
              canUndo ? 'opacity-100 hover:opacity-75' : 'opacity-30 cursor-not-allowed'
            }`}
          >
            <Undo size={24} className="text-zinc-600" />
          </button>
          
          {/* 前进按钮 */}
          <button 
            onClick={() => {
              console.log('Redo button clicked');
              redo();
            }}
            disabled={!canRedo}
            className={`aspect-[1] w-6 self-stretch shrink-0 my-auto rounded-[5px] border-none bg-transparent p-0 cursor-pointer transition-opacity ${
              canRedo ? 'opacity-100 hover:opacity-75' : 'opacity-30 cursor-not-allowed'
            }`}
          >
            <Redo size={24} className="text-zinc-600" />
          </button>
          
          {/* 回复默认按钮 */}
          <button 
            onClick={() => {
              console.log('Reset button clicked');
              resetToDefault();
            }}
            className="aspect-[1] w-6 self-stretch shrink-0 my-auto border-none bg-transparent p-0 cursor-pointer opacity-100 hover:opacity-75 transition-opacity"
          >
            <RotateCcw size={24} className="text-zinc-600" />
          </button>
          
          {/* 下载图片按钮 */}
          <button 
            onClick={() => {
              console.log('Download button clicked');
              downloadImage();
            }}
            className="aspect-[1] w-6 self-stretch shrink-0 my-auto rounded-[5px] border-none bg-transparent p-0 cursor-pointer opacity-100 hover:opacity-75 transition-opacity"
          >
            <Download size={24} className="text-zinc-600" />
          </button>
        </div>
      </div>
    </header>;
};