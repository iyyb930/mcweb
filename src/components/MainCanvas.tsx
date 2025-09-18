import React, { useRef, useEffect, useState, useCallback } from 'react';
import { useEditContext } from '@/contexts/EditContext';
import { Move } from 'lucide-react';
import islandBackground from '@/assets/island-background.png';
export const MainCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const overlayCanvasRef = useRef<HTMLCanvasElement>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const {
    activeTool,
    brushSize,
    scaleSize,
    isDrawing,
    setIsDrawing,
    setBrushSize,
    setScaleSize,
    selectedImage,
    saveState,
    maskData,
    setMaskData,
    imageScale,
    setImageScale,
    imagePosition,
    setImagePosition
  } = useEditContext();
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [mousePos, setMousePos] = useState({
    x: 0,
    y: 0
  });
  const [lastPos, setLastPos] = useState({
    x: 0,
    y: 0
  });
  const [isMouseOver, setIsMouseOver] = useState(false);
  const [imageFrame, setImageFrame] = useState({
    x: 0,
    y: 0,
    width: 0,
    height: 0
  });
  const [canvasSize, setCanvasSize] = useState(400);
  const [imageSize, setImageSize] = useState({
    width: 0,
    height: 0
  });
  const [isResizing, setIsResizing] = useState(false);
  const [isDragging, setIsDragging] = useState(false); // 新增：拖动状态
  const [resizeHandle, setResizeHandle] = useState<string | null>(null);
  const [dragStartPos, setDragStartPos] = useState({
    x: 0,
    y: 0
  }); // 新增：拖动起始位置
  const [redrawRequested, setRedrawRequested] = useState(false); // 新增：重绘请求标志
  const [initialResizeDistance, setInitialResizeDistance] = useState(0); // 新增：缩放起始距离
  const [initialScale, setInitialScale] = useState(1); // 新增：缩放起始比例

  // Calculate effective brush size based on both sliders
  const effectiveBrushSize = Math.max(1, brushSize * scaleSize / 100);

  // 计算canvas尺寸的函数
  const calculateCanvasSize = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const containerRect = container.getBoundingClientRect();
    const availableHeight = containerRect.height;
    const availableWidth = containerRect.width;

    // 根据可用空间计算正方形尺寸，无边距
    const maxSize = Math.min(availableHeight, availableWidth);
    const newSize = Math.max(200, Math.min(800, maxSize)); // 最小200px，最大800px

    setCanvasSize(Math.floor(newSize));
  }, []);
  const getCanvasPosition = useCallback((e: MouseEvent | React.MouseEvent) => {
    const canvas = overlayCanvasRef.current;
    if (!canvas) return {
      x: 0,
      y: 0
    };
    const rect = canvas.getBoundingClientRect();
    const canvasX = e.clientX - rect.left;
    const canvasY = e.clientY - rect.top;
    console.log('鼠标Canvas坐标:', canvasX, canvasY);
    console.log('当前imageFrame:', imageFrame);

    // 将canvas坐标转换为图片frame内的坐标
    const imageX = canvasX - imageFrame.x;
    const imageY = canvasY - imageFrame.y;
    console.log('转换后图片坐标:', imageX, imageY);
    console.log('边界检查: X范围[0,' + imageFrame.width + '], Y范围[0,' + imageFrame.height + ']');

    // 检查是否在图片区域内 - 修复边界检查
    if (imageX < 0 || imageY < 0 || imageX >= imageFrame.width || imageY >= imageFrame.height) {
      console.log('在图片外部 - X:', imageX, 'Y:', imageY);
      return {
        x: -1,
        y: -1
      }; // 在图片外部
    }
    console.log('在图片内部，返回坐标:', imageX, imageY);
    return {
      x: imageX,
      y: imageY
    };
  }, [imageFrame]);
  const drawOnMask = useCallback((fromX: number, fromY: number, toX: number, toY: number, isErasing = false) => {
    const maskCanvas = maskCanvasRef.current;
    if (!maskCanvas) return;
    const ctx = maskCanvas.getContext('2d');
    if (!ctx) return;

    // 验证坐标是否在有效范围内
    if (fromX < 0 || fromY < 0 || toX < 0 || toY < 0) {
      console.log('绘制坐标无效，跳过绘制');
      return;
    }

    // 转换为实际canvas坐标（frame内的坐标转换为canvas坐标）
    const actualFromX = fromX + imageFrame.x;
    const actualFromY = fromY + imageFrame.y;
    const actualToX = toX + imageFrame.x;
    const actualToY = toY + imageFrame.y;
    console.log('绘制：frame坐标', fromX, fromY, toX, toY);
    console.log('绘制：canvas坐标', actualFromX, actualFromY, actualToX, actualToY);

    // 保存当前状态
    ctx.save();

    // 设置裁剪区域为图片frame
    ctx.beginPath();
    ctx.rect(imageFrame.x, imageFrame.y, imageFrame.width, imageFrame.height);
    ctx.clip();

    // Draw on mask canvas in black and white (no transparency here)
    ctx.globalCompositeOperation = isErasing ? 'destination-out' : 'source-over';
    ctx.lineWidth = effectiveBrushSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = 'white';
    ctx.fillStyle = 'white';
    if (actualFromX === actualToX && actualFromY === actualToY) {
      // Single point
      ctx.beginPath();
      ctx.arc(actualFromX, actualFromY, effectiveBrushSize / 2, 0, 2 * Math.PI);
      ctx.fill();
    } else {
      // Line
      ctx.beginPath();
      ctx.moveTo(actualFromX, actualFromY);
      ctx.lineTo(actualToX, actualToY);
      ctx.stroke();
    }

    // 恢复状态（移除裁剪区域）
    ctx.restore();

    // Update the visible overlay
    updateOverlayFromMask();
    
    // 每次绘制后更新context中的maskData
    const maskCanvasForUpdate = maskCanvasRef.current;
    if (maskCanvasForUpdate) {
      const ctxForUpdate = maskCanvasForUpdate.getContext('2d');
      if (ctxForUpdate) {
        const imageData = ctxForUpdate.getImageData(0, 0, maskCanvasForUpdate.width, maskCanvasForUpdate.height);
        setMaskData(imageData);
      }
    }
  }, [effectiveBrushSize, imageFrame]);
  const updateOverlayFromMask = useCallback(() => {
    const maskCanvas = maskCanvasRef.current;
    const overlayCanvas = overlayCanvasRef.current;
    if (!maskCanvas || !overlayCanvas) return;
    const maskCtx = maskCanvas.getContext('2d');
    const overlayCtx = overlayCanvas.getContext('2d');
    if (!maskCtx || !overlayCtx) return;

    // Clear overlay
    overlayCtx.clearRect(0, 0, overlayCanvas.width, overlayCanvas.height);

    // Get mask data
    const maskData = maskCtx.getImageData(0, 0, maskCanvas.width, maskCanvas.height);
    const overlayData = overlayCtx.createImageData(maskCanvas.width, maskCanvas.height);

    // Convert white mask to colored overlay with consistent transparency
    for (let i = 0; i < maskData.data.length; i += 4) {
      const alpha = maskData.data[i]; // Using red channel as alpha
      if (alpha > 0) {
        overlayData.data[i] = 255; // R - red for erase
        overlayData.data[i + 1] = 100; // G - green  
        overlayData.data[i + 2] = 100; // B - blue
        overlayData.data[i + 3] = 110; // A - slightly more opaque (about 0.43)
      }
    }
    overlayCtx.putImageData(overlayData, 0, 0);
  }, []);
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    console.log('Mouse down - activeTool:', activeTool);
    if (activeTool === 'vary') return;
    const pos = getCanvasPosition(e);
    console.log('Mouse down - pos:', pos);
    if (pos.x < 0 || pos.y < 0) {
      console.log('Mouse down - 在图片外部，不响应');
      return; // 在图片外部，不响应
    }
    console.log('Mouse down - 开始绘制');
    setIsDrawing(true);
    setLastPos(pos);

    // Draw initial point on mask
    drawOnMask(pos.x, pos.y, pos.x, pos.y, activeTool === 'restore');
  }, [activeTool, setIsDrawing, getCanvasPosition, drawOnMask]);
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const pos = getCanvasPosition(e);

    // 更新鼠标位置（用于显示光标），使用canvas相对坐标
    const canvas = overlayCanvasRef.current;
    if (canvas) {
      const rect = canvas.getBoundingClientRect();
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      });
    }
    if (pos.x < 0 || pos.y < 0) return; // 在图片外部，不绘制

    if (isDrawing && activeTool !== 'vary') {
      console.log('Mouse move - 正在绘制', pos, '到', lastPos);
      // Draw line from last position to current position on mask
      drawOnMask(lastPos.x, lastPos.y, pos.x, pos.y, activeTool === 'restore');
      setLastPos(pos);
    }
  }, [isDrawing, activeTool, lastPos, getCanvasPosition, drawOnMask]);
  const handleMouseUp = useCallback(() => {
    if (isDrawing) {
      console.log('Mouse up - finishing drawing, will save state');
      // 绘制结束时保存状态到历史记录 - 延迟确保状态已更新
      setTimeout(() => {
        console.log('Delayed save state execution');
        saveState();
      }, 100);
    }
    setIsDrawing(false);
  }, [isDrawing, setIsDrawing, saveState]);
  const handleMouseEnter = useCallback(() => {
    setIsMouseOver(true);
  }, []);
  const handleMouseLeave = useCallback(() => {
    setIsMouseOver(false);
    setIsDrawing(false);
  }, [setIsDrawing]);
  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -2 : 2;
    if (activeTool === 'erase') {
      setBrushSize(prev => Math.max(1, Math.min(314, prev + delta)));
    } else if (activeTool === 'restore') {
      setScaleSize(prev => Math.max(1, Math.min(314, prev + delta)));
    }
  }, [activeTool]);

  // 绘制透明背景格子
  const drawCheckeredBackground = useCallback((ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number) => {
    const checkSize = 12;
    ctx.save();

    // 裁剪到指定区域
    ctx.beginPath();
    ctx.rect(x, y, width, height);
    ctx.clip();
    for (let i = 0; i < Math.ceil(width / checkSize); i++) {
      for (let j = 0; j < Math.ceil(height / checkSize); j++) {
        ctx.fillStyle = (i + j) % 2 === 0 ? '#ffffff' : '#e0e0e0';
        ctx.fillRect(x + i * checkSize, y + j * checkSize, checkSize, checkSize);
      }
    }
    ctx.restore();
  }, []);

  // 处理图片缩放
  const handleResizeStart = useCallback((e: React.MouseEvent, handle: string) => {
    e.preventDefault();
    e.stopPropagation();
    setIsResizing(true);
    setResizeHandle(handle);

    // 记录初始状态
    const canvas = overlayCanvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // 计算鼠标相对于frame中心的距离
    const centerX = imageFrame.x + imageFrame.width / 2;
    const centerY = imageFrame.y + imageFrame.height / 2;
    const deltaX = mouseX - centerX;
    const deltaY = mouseY - centerY;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    setInitialResizeDistance(distance);
    setInitialScale(imageScale);
  }, [imageFrame, imageScale]);

  // 处理图片拖动开始
  const handleDragStart = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
    const canvas = overlayCanvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    setDragStartPos({
      x: e.clientX - rect.left - imagePosition.x,
      y: e.clientY - rect.top - imagePosition.y
    });
  }, [imagePosition]);

  // 处理图片拖动移动
  const handleDragMove = useCallback((e: MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const canvas = overlayCanvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const newX = e.clientX - rect.left - dragStartPos.x;
    const newY = e.clientY - rect.top - dragStartPos.y;
    setImagePosition({
      x: newX,
      y: newY
    });

    // 使用节流的方式重绘，避免过度重绘
    if (!redrawRequested) {
      setRedrawRequested(true);
      requestAnimationFrame(() => {
        const canvas = canvasRef.current;
        const image = imageRef.current;
        if (canvas && image) {
          const ctx = canvas.getContext('2d');
          if (ctx) {
            // 清空canvas
            ctx.fillStyle = '#f5f5f5';
            ctx.fillRect(0, 0, canvasSize, canvasSize);

            // 重绘格子背景
            drawCheckeredBackground(ctx, imageFrame.x, imageFrame.y, imageFrame.width, imageFrame.height);

            // 计算缩放后的图片尺寸和位置
            const scaledWidth = imageFrame.width * imageScale;
            const scaledHeight = imageFrame.height * imageScale;
            const scaledX = imageFrame.x + (imageFrame.width - scaledWidth) / 2 + newX;
            const scaledY = imageFrame.y + (imageFrame.height - scaledHeight) / 2 + newY;

            // 设置裁剪区域为frame范围
            ctx.save();
            ctx.beginPath();
            ctx.rect(imageFrame.x, imageFrame.y, imageFrame.width, imageFrame.height);
            ctx.clip();

            // 绘制图片
            ctx.drawImage(image, scaledX, scaledY, scaledWidth, scaledHeight);

            // 恢复canvas状态
            ctx.restore();
          }
        }
        setRedrawRequested(false);
      });
    }
  }, [isDragging, dragStartPos, canvasSize, drawCheckeredBackground, imageFrame, imageScale, redrawRequested]);

  // 处理拖动结束
  const handleDragEnd = useCallback(() => {
    if (isDragging) {
      console.log('Drag ended, saving state');
      setIsDragging(false);
      // 拖动结束时保存状态
      setTimeout(() => saveState(), 100);
    }
  }, [isDragging, saveState]);
  const handleResizeMove = useCallback((e: MouseEvent) => {
    if (!isResizing || !resizeHandle) return;
    e.preventDefault();
    const canvas = overlayCanvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // 计算鼠标相对于frame中心的向量
    const centerX = imageFrame.x + imageFrame.width / 2;
    const centerY = imageFrame.y + imageFrame.height / 2;

    // 计算从中心到鼠标的距离
    const deltaX = mouseX - centerX;
    const deltaY = mouseY - centerY;
    const currentDistance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

    // 计算距离变化比例
    const distanceRatio = initialResizeDistance > 0 ? currentDistance / initialResizeDistance : 1;

    // 基于初始缩放比例和距离变化计算新的缩放比例
    let newScale = initialScale * distanceRatio;

    // 确保最小缩放为0.1，最大为3
    newScale = Math.max(0.1, Math.min(3, newScale));
    setImageScale(newScale);

    // 重绘canvas（只重绘图片，不改变frame）
    const canvas2 = canvasRef.current;
    const image = imageRef.current;
    if (canvas2 && image) {
      const ctx = canvas2.getContext('2d');
      if (ctx) {
        // 清空canvas
        ctx.fillStyle = '#f5f5f5';
        ctx.fillRect(0, 0, canvasSize, canvasSize);

        // 重绘格子背景（frame大小不变）
        drawCheckeredBackground(ctx, imageFrame.x, imageFrame.y, imageFrame.width, imageFrame.height);

        // 计算缩放后的图片尺寸
        const scaledWidth = imageFrame.width * newScale;
        const scaledHeight = imageFrame.height * newScale;

        // 计算缩放后的图片位置（在frame内居中，加上拖动偏移）
        const scaledX = imageFrame.x + (imageFrame.width - scaledWidth) / 2 + imagePosition.x;
        const scaledY = imageFrame.y + (imageFrame.height - scaledHeight) / 2 + imagePosition.y;

        // 设置裁剪区域为frame范围
        ctx.save();
        ctx.beginPath();
        ctx.rect(imageFrame.x, imageFrame.y, imageFrame.width, imageFrame.height);
        ctx.clip();

        // 绘制缩放后的图片（只在frame范围内显示）
        ctx.drawImage(image, scaledX, scaledY, scaledWidth, scaledHeight);

        // 恢复canvas状态
        ctx.restore();
      }
    }
  }, [isResizing, resizeHandle, imageFrame, imagePosition, canvasSize, drawCheckeredBackground, initialResizeDistance, initialScale]);
  const handleResizeEnd = useCallback(() => {
    if (isResizing) {
      console.log('Resize ended, saving state');
      setIsResizing(false);
      setResizeHandle(null);
      // 缩放结束时保存状态
      setTimeout(() => saveState(), 100);
    }
  }, [isResizing, saveState]);

  // 添加全局鼠标事件监听
  useEffect(() => {
    if (isResizing) {
      document.addEventListener('mousemove', handleResizeMove);
      document.addEventListener('mouseup', handleResizeEnd);
      return () => {
        document.removeEventListener('mousemove', handleResizeMove);
        document.removeEventListener('mouseup', handleResizeEnd);
      };
    }
  }, [isResizing, handleResizeMove, handleResizeEnd]);

  // 添加拖动事件监听
  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleDragMove);
      document.addEventListener('mouseup', handleDragEnd);
      return () => {
        document.removeEventListener('mousemove', handleDragMove);
        document.removeEventListener('mouseup', handleDragEnd);
      };
    }
  }, [isDragging, handleDragMove, handleDragEnd]);

  // 重绘canvas（不重置缩放和位置）
  const redrawCanvas = useCallback(() => {
    const image = imageRef.current;
    const canvas = canvasRef.current;
    if (!image || !canvas || !isImageLoaded || canvasSize === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 清空canvas
    ctx.fillStyle = '#f5f5f5';
    ctx.fillRect(0, 0, canvasSize, canvasSize);

    // 绘制透明背景（黑白格子）
    drawCheckeredBackground(ctx, imageFrame.x, imageFrame.y, imageFrame.width, imageFrame.height);

    // 在frame区域绘制图片（应用缩放和位置偏移）
    const scaledWidth = imageFrame.width * imageScale;
    const scaledHeight = imageFrame.height * imageScale;
    const scaledX = imageFrame.x + (imageFrame.width - scaledWidth) / 2 + imagePosition.x;
    const scaledY = imageFrame.y + (imageFrame.height - scaledHeight) / 2 + imagePosition.y;

    // 设置裁剪区域为frame范围
    ctx.save();
    ctx.beginPath();
    ctx.rect(imageFrame.x, imageFrame.y, imageFrame.width, imageFrame.height);
    ctx.clip();

    // 绘制图片（只在frame范围内显示）
    ctx.drawImage(image, scaledX, scaledY, scaledWidth, scaledHeight);

    // 恢复canvas状态
    ctx.restore();
  }, [isImageLoaded, canvasSize, drawCheckeredBackground, imageFrame, imageScale, imagePosition]);
  const setupCanvases = useCallback(() => {
    const image = imageRef.current;
    const canvas = canvasRef.current;
    const overlayCanvas = overlayCanvasRef.current;
    const maskCanvas = maskCanvasRef.current;
    if (!image || !canvas || !overlayCanvas || !maskCanvas || !isImageLoaded || canvasSize === 0) return;
    const ctx = canvas.getContext('2d');
    const overlayCtx = overlayCanvas.getContext('2d');
    const maskCtx = maskCanvas.getContext('2d');
    if (!ctx || !overlayCtx || !maskCtx) return;

    // 设置动态计算的canvas尺寸
    [canvas, overlayCanvas, maskCanvas].forEach(canvasElement => {
      canvasElement.width = canvasSize;
      canvasElement.height = canvasSize;
      canvasElement.style.width = `${canvasSize}px`;
      canvasElement.style.height = `${canvasSize}px`;
    });

    // 计算图片在canvas中的显示区域（frame）
    const naturalWidth = image.naturalWidth;
    const naturalHeight = image.naturalHeight;
    if (naturalWidth === 0 || naturalHeight === 0) return;
    const aspectRatio = naturalWidth / naturalHeight;
    let frameWidth, frameHeight;

    // 在canvas内显示图片，保持宽高比，无边距
    if (aspectRatio > 1) {
      // 图片更宽，以canvas宽度为准
      frameWidth = canvasSize;
      frameHeight = frameWidth / aspectRatio;
    } else {
      // 图片更高，以canvas高度为准
      frameHeight = canvasSize;
      frameWidth = frameHeight * aspectRatio;
    }
    const frameX = (canvasSize - frameWidth) / 2;
    const frameY = (canvasSize - frameHeight) / 2;

    // 更新图片frame信息
    setImageFrame({
      x: frameX,
      y: frameY,
      width: frameWidth,
      height: frameHeight
    });

    // 更新图片实际尺寸
    setImageSize({
      width: frameWidth,
      height: frameHeight
    });
    console.log('Canvas尺寸:', canvasSize);
    console.log('图片Frame:', frameX, frameY, frameWidth, frameHeight);

    // 清空所有canvas
    ctx.fillStyle = '#f5f5f5';
    ctx.fillRect(0, 0, canvasSize, canvasSize);

    // 绘制透明背景（黑白格子）
    drawCheckeredBackground(ctx, frameX, frameY, frameWidth, frameHeight);

    // 在frame区域绘制图片（应用缩放和位置偏移）
    const scaledWidth = frameWidth * imageScale;
    const scaledHeight = frameHeight * imageScale;
    const scaledX = frameX + (frameWidth - scaledWidth) / 2 + imagePosition.x;
    const scaledY = frameY + (frameHeight - scaledHeight) / 2 + imagePosition.y;

    // 设置裁剪区域为frame范围
    ctx.save();
    ctx.beginPath();
    ctx.rect(frameX, frameY, frameWidth, frameHeight);
    ctx.clip();

    // 绘制图片（只在frame范围内显示）
    ctx.drawImage(image, scaledX, scaledY, scaledWidth, scaledHeight);

    // 恢复canvas状态
    ctx.restore();

    // 清空覆盖层，只在图片区域初始化蒙版
    overlayCtx.clearRect(0, 0, canvasSize, canvasSize);
    maskCtx.fillStyle = 'black';
    maskCtx.fillRect(0, 0, canvasSize, canvasSize);

    // 初始化图片缩放比例和位置
    setImageScale(1);
    setImagePosition({
      x: 0,
      y: 0
    });
  }, [isImageLoaded, canvasSize, drawCheckeredBackground]);
  useEffect(() => {
    calculateCanvasSize();
  }, [calculateCanvasSize]);
  useEffect(() => {
    if (isImageLoaded && canvasSize > 0) {
      // Execute immediately for faster switching
      setupCanvases();
    }
  }, [isImageLoaded, setupCanvases, selectedImage, canvasSize]);

  // 监听窗口大小变化重新计算 canvas 尺寸
  useEffect(() => {
    const handleResize = () => {
      calculateCanvasSize();
      if (isImageLoaded) {
        setupCanvases();
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isImageLoaded, setupCanvases, calculateCanvasSize]);
  
  // 监听重绘事件（用于撤销/重做操作）
  useEffect(() => {
    const handleRedrawCanvas = () => {
      console.log('Redraw canvas event triggered');
      console.log('Current imageScale:', imageScale, 'imagePosition:', imagePosition);
      console.log('Current maskData exists:', !!maskData);
      
      const maskCanvas = maskCanvasRef.current;
      const overlayCanvas = overlayCanvasRef.current;
      
      if (maskCanvas && overlayCanvas) {
        const maskCtx = maskCanvas.getContext('2d');
        const overlayCtx = overlayCanvas.getContext('2d');
        
        if (maskCtx && overlayCtx) {
          // 清空现有内容
          maskCtx.fillStyle = 'black';
          maskCtx.fillRect(0, 0, maskCanvas.width, maskCanvas.height);
          overlayCtx.clearRect(0, 0, overlayCanvas.width, overlayCanvas.height);
          
          // 如果有maskData，恢复它；如果没有，保持清空状态
          if (maskData) {
            console.log('Restoring maskData');
            maskCtx.putImageData(maskData, 0, 0);
            updateOverlayFromMask();
          } else {
            console.log('No maskData to restore - keeping clean state');
          }
        }
      }
      
      // 重绘主canvas - 强制立即重绘
      setTimeout(() => {
        console.log('Executing delayed redraw with current states');
        redrawCanvas();
      }, 10);
    };
    
    window.addEventListener('redrawCanvas', handleRedrawCanvas);
    return () => window.removeEventListener('redrawCanvas', handleRedrawCanvas);
  }, [maskData, redrawCanvas, updateOverlayFromMask, imageScale, imagePosition]);

  // 下载图片功能
  const handleDownloadImage = useCallback(() => {
    console.log('Downloading image...');
    
    const image = imageRef.current;
    const overlayCanvas = overlayCanvasRef.current;
    
    if (!image || !overlayCanvas || !isImageLoaded) {
      console.log('Image or overlay canvas not available for download');
      return;
    }

    // 获取图片的原始尺寸
    const originalWidth = image.naturalWidth;
    const originalHeight = image.naturalHeight;
    
    if (originalWidth === 0 || originalHeight === 0) {
      console.log('Invalid image dimensions');
      return;
    }

    // 创建临时canvas，使用图片的原始尺寸
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = originalWidth;
    tempCanvas.height = originalHeight;
    const tempCtx = tempCanvas.getContext('2d');
    
    if (!tempCtx) {
      console.log('Temp context not available');
      return;
    }

    // 绘制原始图片
    tempCtx.drawImage(image, 0, 0, originalWidth, originalHeight);
    
    // 如果有遮罩层，需要将其缩放到原始图片尺寸并应用
    const overlayCtx = overlayCanvas.getContext('2d');
    if (overlayCtx) {
      // 获取遮罩数据，只取图片frame区域
      const maskImageData = overlayCtx.getImageData(
        imageFrame.x, 
        imageFrame.y, 
        imageFrame.width, 
        imageFrame.height
      );
      
      // 创建临时canvas来缩放遮罩到原始图片尺寸
      const maskCanvas = document.createElement('canvas');
      maskCanvas.width = originalWidth;
      maskCanvas.height = originalHeight;
      const maskCtx = maskCanvas.getContext('2d');
      
      if (maskCtx) {
        // 创建临时canvas用于缩放遮罩
        const tempMaskCanvas = document.createElement('canvas');
        tempMaskCanvas.width = imageFrame.width;
        tempMaskCanvas.height = imageFrame.height;
        const tempMaskCtx = tempMaskCanvas.getContext('2d');
        
        if (tempMaskCtx) {
          // 将遮罩数据放到临时canvas
          tempMaskCtx.putImageData(maskImageData, 0, 0);
          
          // 将缩放后的遮罩绘制到最终canvas上
          maskCtx.drawImage(tempMaskCanvas, 0, 0, imageFrame.width, imageFrame.height, 0, 0, originalWidth, originalHeight);
          
          // 将遮罩叠加到图片上
          tempCtx.drawImage(maskCanvas, 0, 0);
        }
      }
    }

    // 转换为blob并下载
    tempCanvas.toBlob((blob) => {
      if (!blob) {
        console.log('Failed to create blob');
        return;
      }
      
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `edited-image-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      console.log('Image downloaded successfully');
    }, 'image/png');
  }, [imageFrame, isImageLoaded]);

  // 监听下载事件
  useEffect(() => {
    const handleDownload = () => {
      handleDownloadImage();
    };
    
    window.addEventListener('downloadImage', handleDownload);
    return () => {
      window.removeEventListener('downloadImage', handleDownload);
    };
  }, [handleDownloadImage]);
  
  const handleImageLoad = () => {
    setIsImageLoaded(true);
  };
  useEffect(() => {
    setIsImageLoaded(false);
    setImagePosition({
      x: 0,
      y: 0
    }); // 重置图片位置
  }, [selectedImage]);
  return <main className="flex min-w-60 justify-center flex-1 shrink basis-4 max-md:max-w-full overflow-hidden">
      <div className="min-w-60 w-[768px] flex flex-col h-full overflow-hidden">
        <div className="flex flex-1 w-full items-center justify-center max-md:max-w-full overflow-hidden">
          <div ref={containerRef} className="relative flex items-center justify-center w-full h-full overflow-hidden">
            {/* 调试信息 */}
            
            
            {/* Reference image for size calculation */}
            <img ref={imageRef} src={selectedImage || islandBackground} alt="Reference image" className="hidden" onLoad={handleImageLoad} draggable={false} />
            
            {/* Canvas container with exact positioning */}
            <div className="relative" style={{
            width: canvasSize,
            height: canvasSize
          }}>
              {/* Checkered background for the frame area */}
              <div className="absolute bg-white" style={{
              left: imageFrame.x,
              top: imageFrame.y,
              width: imageFrame.width,
              height: imageFrame.height,
              backgroundImage: `
                    linear-gradient(45deg, #f0f0f0 25%, transparent 25%),
                    linear-gradient(-45deg, #f0f0f0 25%, transparent 25%),
                    linear-gradient(45deg, transparent 75%, #f0f0f0 75%),
                    linear-gradient(-45deg, transparent 75%, #f0f0f0 75%)
                  `,
              backgroundSize: '16px 16px',
              backgroundPosition: '0 0, 0 8px, 8px -8px, -8px 0px',
              zIndex: 0
            }} />
              
              {/* Main display canvas */}
              <canvas ref={canvasRef} width={canvasSize} height={canvasSize} className="absolute top-0 left-0 border border-gray-300 rounded" style={{
              pointerEvents: 'none',
              zIndex: 1
            }} />
              
              {/* Hidden mask canvas for drawing */}
              <canvas ref={maskCanvasRef} width={canvasSize} height={canvasSize} className="absolute top-0 left-0 opacity-0" style={{
              pointerEvents: 'none',
              zIndex: 2
            }} />
              
              {/* Interactive overlay canvas */}
              <canvas ref={overlayCanvasRef} width={canvasSize} height={canvasSize} className="absolute top-0 left-0" onMouseDown={e => {
              console.log('Canvas mouseDown event triggered!');
              handleMouseDown(e);
            }} onMouseMove={e => {
              handleMouseMove(e);
            }} onMouseUp={e => {
              console.log('Canvas mouseUp event triggered!');
              handleMouseUp();
            }} onMouseEnter={e => {
              console.log('Canvas mouseEnter event triggered!');
              handleMouseEnter();
            }} onMouseLeave={e => {
              console.log('Canvas mouseLeave event triggered!');
              handleMouseLeave();
            }} onWheel={handleWheel} style={{
              pointerEvents: 'auto',
              zIndex: 20,
              cursor: activeTool !== 'vary' ? 'none' : 'default'
            }} />
              
              {/* Visual frame around scaled image area with resize handles */}
              <div className="absolute border-2 border-blue-400 pointer-events-none" style={{
              left: imageFrame.x + (imageFrame.width - imageSize.width * imageScale) / 2 + imagePosition.x,
              top: imageFrame.y + (imageFrame.height - imageSize.height * imageScale) / 2 + imagePosition.y,
              width: imageSize.width * imageScale,
              height: imageSize.height * imageScale,
              zIndex: 25
            }}>
                {/* Draggable bar in the center of the image */}
                <div className="absolute bg-white/90 backdrop-blur-sm border border-gray-200 rounded-lg cursor-move flex items-center justify-center shadow-lg hover:bg-white transition-colors" style={{
                left: '50%',
                top: '50%',
                width: '34px',
                height: '34px',
                transform: 'translate(-50%, -50%)',
                zIndex: 30,
                pointerEvents: 'auto'
              }} onMouseDown={handleDragStart}>
                  <Move size={14} className="text-gray-600" />
                </div>
                
                {/* Corner resize handles - 固定在frame四角 */}
                <div className="absolute w-3 h-3 bg-blue-500 border border-white cursor-nw-resize pointer-events-auto" style={{
                left: -6,
                top: -6
              }} onMouseDown={e => handleResizeStart(e, 'top-left')} />
                <div className="absolute w-3 h-3 bg-blue-500 border border-white cursor-ne-resize pointer-events-auto" style={{
                right: -6,
                top: -6
              }} onMouseDown={e => handleResizeStart(e, 'top-right')} />
                <div className="absolute w-3 h-3 bg-blue-500 border border-white cursor-sw-resize pointer-events-auto" style={{
                left: -6,
                bottom: -6
              }} onMouseDown={e => handleResizeStart(e, 'bottom-left')} />
                <div className="absolute w-3 h-3 bg-blue-500 border border-white cursor-se-resize pointer-events-auto" style={{
                right: -6,
                bottom: -6
              }} onMouseDown={e => handleResizeStart(e, 'bottom-right')} />
              </div>
              
              {/* Custom cursor indicator - positioned relative to canvas */}
              {activeTool !== 'vary' && isMouseOver && <div className="absolute pointer-events-none" style={{
              transform: 'translate(-50%, -50%)',
              left: mousePos.x,
              top: mousePos.y,
              zIndex: 30
            }}>
                  {/* Outer circle with dashed border */}
                  <div className="border-2 border-dashed rounded-full flex items-center justify-center" style={{
                width: effectiveBrushSize,
                height: effectiveBrushSize,
                borderColor: activeTool === 'erase' ? 'rgba(255,100,100,0.8)' : 'rgba(100,150,255,0.8)',
                backgroundColor: activeTool === 'erase' ? 'rgba(255,100,100,0.1)' : 'rgba(100,150,255,0.1)'
              }}>
                    {/* Center symbol */}
                    <div className="flex items-center justify-center font-bold text-sm" style={{
                  color: activeTool === 'erase' ? 'rgba(255,100,100,0.9)' : 'rgba(100,150,255,0.9)',
                  fontSize: Math.min(16, effectiveBrushSize / 4)
                }}>
                      {activeTool === 'erase' ? '−' : '+'}
                    </div>
                  </div>
                </div>}
            </div>
          </div>
        </div>
      </div>
    </main>;
};