export const useDragPanel = (initialTop = 282) => {
  const panelTranslateY = ref(0);
  const isDragging = ref(false);
  const contentRef = ref<HTMLElement | null>(null);

  let startY = 0;
  let startTranslate = 0;

  const canDragDown = () => {
    if (!contentRef.value) return true;
    return contentRef.value.scrollTop <= 0;
  };

  const canDragUp = () => {
    if (!contentRef.value) return true;
    const { scrollTop, scrollHeight, clientHeight } = contentRef.value;
    return scrollTop + clientHeight >= scrollHeight - 5;
  };

  const move = (currentY: number) => {
    if (!isDragging.value) return;

    const deltaY = currentY - startY;
    const isDraggingDown = deltaY > 0;
    const isDraggingUp = deltaY < 0;

    if (isDraggingDown && !canDragDown()) return;
    if (isDraggingUp && !canDragUp() && panelTranslateY.value === -initialTop)
      return;

    let nextTranslate = startTranslate + deltaY;

    if (nextTranslate > 0) nextTranslate = 0;
    if (nextTranslate < -initialTop) nextTranslate = -initialTop;

    panelTranslateY.value = nextTranslate;
  };

  const startMouseDrag = (e: MouseEvent) => {
    isDragging.value = true;
    startY = e.clientY;
    startTranslate = panelTranslateY.value;

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", stopDrag);
  };

  const onMouseMove = (e: MouseEvent) => move(e.clientY);

  const startTouchDrag = (e: TouchEvent) => {
    isDragging.value = true;
    startY = e.touches[0].clientY;
    startTranslate = panelTranslateY.value;

    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", stopDrag);
  };

  const onTouchMove = (e: TouchEvent) => {
    const currentY = e.touches[0].clientY;
    const deltaY = currentY - startY;
    const isDraggingDown = deltaY > 0;
    const isDraggingUp = deltaY < 0;

    if (isDraggingDown && canDragDown()) {
      e.preventDefault();
    }
    if (isDraggingUp && canDragUp() && panelTranslateY.value < 0) {
      e.preventDefault();
    }

    move(currentY);
  };

  const stopDrag = () => {
    isDragging.value = false;


    if (panelTranslateY.value < -100) {
      panelTranslateY.value = -initialTop;
    } else {
      panelTranslateY.value = 0;
    }

    if(panelTranslateY.value === -167){
      contentRef.value?.classList.remove('overflow-hidden');
      contentRef.value?.classList.add('overflow-auto');
    }else{
       contentRef.value?.classList.add('overflow-hidden');
      contentRef.value?.classList.remove('overflow-auto');
    }

    window.removeEventListener("mousemove", onMouseMove);
    window.removeEventListener("mouseup", stopDrag);
    window.removeEventListener("touchmove", onTouchMove);
    window.removeEventListener("touchend", stopDrag);
  };

  return {
    panelTranslateY,
    isDragging,
    contentRef,
    startMouseDrag,
    startTouchDrag,
  };
};
