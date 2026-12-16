'use strict';
const projects = {
  asi: {
    category: '01 / IGNITION & TEST ENGINEERING', title: 'ASI Test Stand', subtitle: 'Augmented Spark Igniter development', role: 'ROLE / Sole engineer · Started March 2026',
    sections: [
      ['The purpose', 'Build a dedicated platform to test augmented spark igniters, with planned evaluation of ethanol-, hydrogen-, and methane-fueled torch igniters.'],
      ['My contribution', 'Develop the fluid system, data acquisition system, and control software as an integrated test platform. This work brings mechanical hardware, electrical interfaces, and measurement into one system.'],
      ['Engineering scope', ['Pressure measurement with 4–20 mA transducers and voltage conversion for data acquisition.', 'LabJack interfaces for recording data and commanding test hardware.', 'Relay-based control of solenoid valves and ignition hardware.', 'Calibration and analysis to relate electrical measurements to physical pressure.']],
      ['What the work demands', 'A test stand has to support both operation and interpretation. Component selection, wiring, control behavior, and sensor calibration must agree with the physical system being tested.']
    ], note: 'This overview describes development scope; no unverified ignition or performance results are presented.'
  }
};
const dialog = document.getElementById('project-dialog');
const content = document.getElementById('dialog-content');
let trigger;
function add(tag, text, className) { const el = document.createElement(tag); el.textContent = text; if(className) el.className = className; return el; }
document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => {
  const project = projects[button.dataset.project]; trigger = button;
  document.getElementById('dialog-category').textContent = project.category;
  content.replaceChildren();
  const title = add('h2', project.title); title.id = 'dialog-title'; content.append(title, add('p', project.subtitle, 'dialog-subtitle'), add('p', project.role, 'dialog-role'));
  project.sections.forEach(([heading, text]) => { content.append(add('h3', heading)); if(Array.isArray(text)) { const list = document.createElement('ul'); text.forEach(item => list.append(add('li', item))); content.append(list); } else content.append(add('p', text)); });
  dialog.showModal(); document.body.style.overflow = 'hidden'; document.getElementById('close-dialog').focus();
}));
document.getElementById('close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if(event.target === dialog) { const r = dialog.getBoundingClientRect(); if(event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
dialog.addEventListener('close', () => { document.body.style.overflow = ''; if(trigger) trigger.focus(); });
