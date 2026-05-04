export const useDragPanel = (initialTop = 282) => {
  const panelTranslateY = ref(0);
  const isDragging = ref(false);

  let startY = 0;
  let startTranslate = 0;

  const move = (currentY: number) => {
    if (!isDragging.value) return;

    const deltaY = currentY - startY;
    let nextTranslate = startTranslate + deltaY;

    // محدودیت‌ها
    if (nextTranslate > 0) nextTranslate = 0;
    if (nextTranslate < -initialTop) nextTranslate = -initialTop;

    panelTranslateY.value = nextTranslate;
  };

  // Mouse
  const startMouseDrag = (e: MouseEvent) => {
    isDragging.value = true;
    startY = e.clientY;
    startTranslate = panelTranslateY.value;

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", stopDrag);
  };
  const onMouseMove = (e: MouseEvent) => move(e.clientY);

  // Touch
  const startTouchDrag = (e: TouchEvent) => {
    isDragging.value = true;
    startY = e.touches[0].clientY;
    startTranslate = panelTranslateY.value;

    window.addEventListener("touchmove", onTouchMove);
    window.addEventListener("touchend", stopDrag);
  };
  const onTouchMove = (e: TouchEvent) => move(e.touches[0].clientY);

  const stopDrag = () => {
    isDragging.value = false;

    // Snapping UX
    if (panelTranslateY.value < -100) {
      panelTranslateY.value = -initialTop;
    } else {
      panelTranslateY.value = 0;
    }

    // پاکسازی لیسنرها
    window.removeEventListener("mousemove", onMouseMove);
    window.removeEventListener("mouseup", stopDrag);
    window.removeEventListener("touchmove", onTouchMove);
    window.removeEventListener("touchend", stopDrag);
  };

  return {
    panelTranslateY,
    isDragging,
    startMouseDrag,
    startTouchDrag,
  };
};
