// pdf.js's toolbar is plain HTML, so the slots get an element in it to render into
export function addToolbarSlots(container: HTMLElement) {
  return {
    left: addSlotBefore(container.querySelector('#viewsManagerToggleButton')!),
    right: addSlotBefore(
      container.querySelector('#printButton')!.parentElement!,
    ),
  };
}

function addSlotBefore(element: Element) {
  const slot = document.createElement('div');
  slot.className = 'vue-pdf-app-slot toolbarHorizontalGroup';
  element.before(slot);
  return slot;
}
