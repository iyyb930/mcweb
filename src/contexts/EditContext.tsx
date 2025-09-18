import React, { createContext, useContext, useState, ReactNode } from 'react';
import islandBackground from '@/assets/island-background.png';

export type Tool = 'vary' | 'erase' | 'restore';

interface HistoryState {
  maskData: ImageData | null;
  imageScale: number;
  imagePosition: { x: number; y: number };
  activeTool: Tool;
  brushSize: number;
  scaleSize: number;
}

interface EditContextType {
  activeTool: Tool;
  setActiveTool: (tool: Tool) => void;
  brushSize: number;
  setBrushSize: (size: number | ((prev: number) => number)) => void;
  scaleSize: number;
  setScaleSize: (size: number | ((prev: number) => number)) => void;
  isDrawing: boolean;
  setIsDrawing: (drawing: boolean) => void;
  maskData: ImageData | null;
  setMaskData: (data: ImageData | null) => void;
  selectedImage: string | null;
  setSelectedImage: (image: string | null) => void;
  // 图片变换状态
  imageScale: number;
  setImageScale: (scale: number | ((prev: number) => number)) => void;
  imagePosition: { x: number; y: number };
  setImagePosition: (pos: { x: number; y: number } | ((prev: { x: number; y: number }) => { x: number; y: number })) => void;
  // 历史记录功能
  canUndo: boolean;
  canRedo: boolean;
  undo: () => void;
  redo: () => void;
  saveState: () => void;
  resetToDefault: () => void;
  downloadImage: () => void;
  historyIndex: number;
}

const EditContext = createContext<EditContextType | undefined>(undefined);

export const useEditContext = () => {
  const context = useContext(EditContext);
  if (context === undefined) {
    throw new Error('useEditContext must be used within an EditProvider');
  }
  return context;
};

interface EditProviderProps {
  children: ReactNode;
}

export const EditProvider: React.FC<EditProviderProps> = ({ children }) => {
  const [activeTool, setActiveTool] = useState<Tool>('erase');
  const [brushSize, setBrushSize] = useState(54);
  const [scaleSize, setScaleSize] = useState(54);
  const [isDrawing, setIsDrawing] = useState(false);
  const [maskData, setMaskData] = useState<ImageData | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(
    islandBackground
  );
  
  // 图片变换状态
  const [imageScale, setImageScale] = useState(1);
  const [imagePosition, setImagePosition] = useState({ x: 0, y: 0 });
  
  // 默认状态
  const defaultState: HistoryState = {
    maskData: null,
    imageScale: 1,
    imagePosition: { x: 0, y: 0 },
    activeTool: 'erase' as Tool,
    brushSize: 54,
    scaleSize: 54,
  };
  
  // 历史记录状态 - 初始化时只有默认状态
  const [history, setHistory] = useState<HistoryState[]>([defaultState]);
  const [historyIndex, setHistoryIndex] = useState(0);

  // 历史记录功能 - 修复计算逻辑
  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;
  
  console.log('Current state - historyIndex:', historyIndex, 'history.length:', history.length, 'canUndo:', canUndo, 'canRedo:', canRedo);

  const saveState = () => {
    console.log('=== SAVE STATE START ===');
    console.log('Current maskData exists:', !!maskData);
    console.log('Current historyIndex:', historyIndex, 'history.length:', history.length);
    
    const currentState: HistoryState = {
      maskData,
      imageScale,
      imagePosition,
      activeTool,
      brushSize,
      scaleSize,
    };
    
    // 检查是否与当前历史记录相同
    const currentHistoryState = history[historyIndex];
    if (currentHistoryState && 
        currentHistoryState.activeTool === activeTool &&
        currentHistoryState.brushSize === brushSize &&
        currentHistoryState.scaleSize === scaleSize &&
        currentHistoryState.imageScale === imageScale &&
        currentHistoryState.imagePosition.x === imagePosition.x &&
        currentHistoryState.imagePosition.y === imagePosition.y &&
        currentHistoryState.maskData === maskData) {
      console.log('State unchanged, skipping save');
      return;
    }
    
    // 截断历史记录（删除当前位置之后的所有记录）
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(currentState);
    
    console.log('Saving new state, new history length:', newHistory.length);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
    console.log('=== SAVE STATE COMPLETE ===');
  };

  const undo = () => {
    console.log('=== UNDO START ===');
    console.log('Current historyIndex:', historyIndex, 'canUndo:', canUndo, 'history.length:', history.length);
    
    if (!canUndo) {
      console.log('Cannot undo - no previous state');
      return;
    }
    
    const targetIndex = historyIndex - 1;
    const targetState = history[targetIndex];
    
    console.log('Undoing to index:', targetIndex, 'targetState exists:', !!targetState);
    
    // 立即更新历史索引
    setHistoryIndex(targetIndex);
    
    // 应用目标状态
    if (targetState) {
      setMaskData(targetState.maskData);
      setActiveTool(targetState.activeTool);
      setBrushSize(targetState.brushSize);
      setScaleSize(targetState.scaleSize);
      setImageScale(targetState.imageScale);
      setImagePosition(targetState.imagePosition);
      
      // 触发重绘
      setTimeout(() => {
        console.log('Triggering redraw after undo with imageScale:', targetState.imageScale, 'imagePosition:', targetState.imagePosition);
        const event = new CustomEvent('redrawCanvas');
        window.dispatchEvent(event);
        console.log('=== UNDO COMPLETE ===');
      }, 100);
    }
  };

  const redo = () => {
    console.log('=== REDO START ===');
    console.log('Current historyIndex:', historyIndex, 'canRedo:', canRedo, 'history.length:', history.length);
    
    if (!canRedo) {
      console.log('Cannot redo - no next state');
      return;
    }
    
    const targetIndex = historyIndex + 1;
    const targetState = history[targetIndex];
    
    console.log('Redoing to index:', targetIndex, 'targetState exists:', !!targetState);
    
    // 立即更新历史索引
    setHistoryIndex(targetIndex);
    
    // 应用目标状态
    if (targetState) {
      setMaskData(targetState.maskData);
      setActiveTool(targetState.activeTool);
      setBrushSize(targetState.brushSize);
      setScaleSize(targetState.scaleSize);
      setImageScale(targetState.imageScale);
      setImagePosition(targetState.imagePosition);
      
      // 触发重绘
      setTimeout(() => {
        console.log('Triggering redraw after redo with imageScale:', targetState.imageScale, 'imagePosition:', targetState.imagePosition);
        const event = new CustomEvent('redrawCanvas');
        window.dispatchEvent(event);
        console.log('=== REDO COMPLETE ===');
      }, 100);
    }
  };

  const resetToDefault = () => {
    console.log('=== RESET TO DEFAULT START ===');
    console.log('Current state before reset - historyIndex:', historyIndex, 'maskData exists:', !!maskData);
    
    // 立即更新所有状态
    setMaskData(null);
    setActiveTool(defaultState.activeTool);
    setBrushSize(defaultState.brushSize);
    setScaleSize(defaultState.scaleSize);
    setImageScale(defaultState.imageScale);
    setImagePosition(defaultState.imagePosition);
    
    // 重置历史记录
    const newHistory = [{ ...defaultState, maskData: null }];
    setHistory(newHistory);
    setHistoryIndex(0);
    
    console.log('State reset, triggering canvas clear');
    
    // 延迟触发重绘，确保所有状态都已更新
    setTimeout(() => {
      // 直接清空canvas
      const maskCanvas = document.querySelector('canvas[style*="position: absolute"]') as HTMLCanvasElement;
      const overlayCanvas = document.querySelector('canvas[style*="z-index: 20"]') as HTMLCanvasElement;
      
      if (maskCanvas) {
        const maskCtx = maskCanvas.getContext('2d');
        if (maskCtx) {
          maskCtx.fillStyle = 'black';
          maskCtx.fillRect(0, 0, maskCanvas.width, maskCanvas.height);
          console.log('Mask canvas cleared');
        }
      }
      
      if (overlayCanvas) {
        const overlayCtx = overlayCanvas.getContext('2d');
        if (overlayCtx) {
          overlayCtx.clearRect(0, 0, overlayCanvas.width, overlayCanvas.height);
          console.log('Overlay canvas cleared');
        }
      }
      
      // 触发重绘事件
      const event = new CustomEvent('redrawCanvas');
      window.dispatchEvent(event);
      console.log('=== RESET TO DEFAULT COMPLETE ===');
    }, 100);
  };

  const downloadImage = () => {
    console.log('Download image called');
    // 触发下载功能，这里需要与 MainCanvas 配合实现
    const event = new CustomEvent('downloadImage');
    window.dispatchEvent(event);
  };

  const value = {
    activeTool,
    setActiveTool,
    brushSize,
    setBrushSize,
    scaleSize,
    setScaleSize,
    isDrawing,
    setIsDrawing,
    maskData,
    setMaskData,
    selectedImage,
    setSelectedImage,
    imageScale,
    setImageScale,
    imagePosition,
    setImagePosition,
    canUndo,
    canRedo,
    undo,
    redo,
    saveState,
    resetToDefault,
    downloadImage,
    historyIndex,
  };

  return <EditContext.Provider value={value}>{children}</EditContext.Provider>;
};