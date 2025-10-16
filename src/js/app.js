import { marked } from 'marked';
import DOMPurify from 'dompurify';

const fileContainer = document.querySelector('.file-container');
const fileInput = fileContainer.querySelector('.overlapped');
const previewTitle = document.querySelector('.preview-title');
const previewText = document.querySelector('.preview-text');
const previewHTML = document.querySelector('.preview-html');
const previewImage = document.querySelector('.preview-image');

fileContainer.addEventListener('click', (e) => {
  console.log(e);

  fileInput.dispatchEvent(new MouseEvent('click'));
});

fileContainer.addEventListener('dragover', (e) => {
  e.preventDefault();
});

fileContainer.addEventListener('drop', (e) => {
  e.preventDefault();
  console.log(e);
  console.log(e.dataTransfer.files && e.dataTransfer.files[0]);
  previewImage.src = URL.createObjectURL(
    e.dataTransfer.files && e.dataTransfer.files[0],
  );
});

// setTimeout(() => fileInput.dispatchEvent(new MouseEvent('click')), 6000);

// fileInput.addEventListener("my-custom-event", (e) => {
//   console.log(e);
// });

const displayTextContent = (e) => {
  console.log(e);
  previewText.textContent = e.target.result;
};

const displayMdContent = (e) => {
  console.log(e);
  const rawHtml = marked.parse(e.target.result);

  const cleanHtml = DOMPurify.sanitize(rawHtml);
  previewHTML.innerHTML = cleanHtml;
};

const displayImageContent = (e) => {
  console.log(e);
  previewImage.src = e.target.result;
};

fileInput.addEventListener('change', (e) => {
  console.log(e);
  console.log(fileInput);
  const file = fileInput.files && fileInput.files[0];

  if (!file) return;

  previewTitle.textContent = file.name;
  const url = URL.createObjectURL(file);
  // previewImage.src = url;
  // setTimeout(() => URL.revokeObjectURL(url), 0);

  const link = document.createElement('a');
  link.href = url;
  link.rel = 'noopener';
  link.download = file.name;

  link.click();

//   const reader = new FileReader();
//   reader.addEventListener('load', displayTextContent);
//   reader.addEventListener('load', displayMdContent);
//   reader.addEventListener('load', displayImageContent);
  // reader.readAsText(file);
  // reader.readAsDataURL(file);
});

// Drag and drop

const items = document.querySelector('.items');
const itemsElements = document.querySelectorAll('.items-item');

let actualElement;

const onMouseOver = (event) => {
  console.log(event);

  actualElement.style.top = `${event.clientY}px`;
  actualElement.style.left = `${event.clientX}px`;
};

const onMouseUp = (event) => {
  const mouseUpItem = event.target;
  items.insertBefore(actualElement, mouseUpItem);
  actualElement.classList.remove('dragged');
  actualElement = undefined;

  document.documentElement.removeEventListener('mouseup', onMouseUp);
  document.documentElement.removeEventListener('mouseover', onMouseOver);
};

items.addEventListener('mousedown', (e) => {
  e.preventDefault();
  actualElement = e.target;
  actualElement.classList.add('dragged');

  document.documentElement.addEventListener('mouseup', onMouseUp);
  document.documentElement.addEventListener('mouseover', onMouseOver);
});
