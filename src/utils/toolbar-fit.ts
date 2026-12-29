// Hidden one after the other until the toolbar fits. The rules are in toolbar-fit.css.
const steps = [
  'vue-pdf-app-no-spacer',
  'vue-pdf-app-no-print-save',
  'vue-pdf-app-no-page-arrows',
  'vue-pdf-app-no-zoom-list',
  'vue-pdf-app-no-page-count',
  'vue-pdf-app-no-zoom-buttons',
];

export function fitToolbar(container: HTMLElement) {
  const toolbar = container.querySelector<HTMLElement>('#toolbarViewer')!;
  const leftSlot = toolbar.querySelector<HTMLElement>('.vue-pdf-app-slot')!;
  toolbar.style.setProperty(
    '--vue-pdf-app-left-slot-width',
    `${leftSlot.offsetWidth}px`,
  );
  toolbar.classList.remove(...steps);
  for (const step of steps) {
    if (!isOverflowing(toolbar)) return;
    toolbar.classList.add(step);
  }
}

// Returns a function that stops watching
export function watchToolbarSize(container: HTMLElement) {
  const fit = () => fitToolbar(container);

  // Also runs when a viewer that started out hidden is shown
  const resizeObserver = new ResizeObserver(fit);
  resizeObserver.observe(container.querySelector('#toolbarContainer')!);
  container
    .querySelectorAll('.vue-pdf-app-slot')
    .forEach((slot) => resizeObserver.observe(slot));

  // The page count changes with the PDF, and signed PDFs can get an extra button
  const contentObserver = new MutationObserver(fit);
  contentObserver.observe(container.querySelector('#numPages')!, {
    childList: true,
    characterData: true,
    subtree: true,
  });
  contentObserver.observe(container.querySelector('#signatureProperties')!, {
    attributeFilter: ['hidden'],
  });

  return () => {
    resizeObserver.disconnect();
    contentObserver.disconnect();
  };
}

// Goes by the left, middle and right groups. scrollWidth would count open menus too.
function isOverflowing(toolbar: Element) {
  const { right } = toolbar.getBoundingClientRect();
  return [...toolbar.children].some(
    (group) => group.getBoundingClientRect().right > right + 0.5,
  );
}
