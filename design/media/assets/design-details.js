'use strict';
// "Show all details" under a project's design details list. Load it right after that section.
{
  const section = document.currentScript.previousElementSibling;
  const button = section.querySelector('button');
  button.addEventListener('click', () => {
    section.classList.add('all');
    button.remove();
  });
}
