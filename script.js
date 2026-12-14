'use strict';
const projects = {
  pherb: {
    category: '01 / PROPULSION & OUTREACH', title: 'PHERB', subtitle: 'Portable Hotfire Engine for Rocketry Basics', role: 'ROLE / Lead engineer',
    sections: [
      ['The purpose', 'Develop a portable rocket engine demonstrator that can introduce middle and high school students to STEM and rocketry. The concept follows industry propulsion architecture at a scale intended for outreach.'],
      ['My contribution', 'Lead the engineering development, coordinate the fluid system and engine work, and bring the design through technical reviews with Professor Gerrick and the Technical Review Committee.'],
      ['Engineering scope', ['Gaseous methane and gaseous oxygen in a pressure-fed propulsion system.', 'Integration of regulators, solenoid valves, and supporting fluid hardware.', 'A low-thrust, low-pressure design approach with safety as a guiding requirement.', 'Technical communication for reviews and outreach presentations.']],
      ['Project context', 'The team presented the project at the Liquid Propulsion Symposium in Riverside, California. PHERB connects engineering development with the challenge of making hands-on rocketry education more accessible.']
    ], note: 'Design objectives are described here without claiming a completed performance demonstration.'
  },
  asi: {
    category: '02 / IGNITION & TEST ENGINEERING', title: 'ASI Test Stand', subtitle: 'Augmented Spark Igniter development', role: 'ROLE / Sole engineer · Started March 2026',
    sections: [
      ['The purpose', 'Build a dedicated platform to test augmented spark igniters, with planned evaluation of ethanol-, hydrogen-, and methane-fueled torch igniters.'],
      ['My contribution', 'Develop the fluid system, data acquisition system, and control software as an integrated test platform. This work brings mechanical hardware, electrical interfaces, and measurement into one system.'],
      ['Engineering scope', ['Pressure measurement with 4–20 mA transducers and voltage conversion for data acquisition.', 'LabJack interfaces for recording data and commanding test hardware.', 'Relay-based control of solenoid valves and ignition hardware.', 'Calibration and analysis to relate electrical measurements to physical pressure.']],
      ['What the work demands', 'A test stand has to support both operation and interpretation. Component selection, wiring, control behavior, and sensor calibration must agree with the physical system being tested.']
    ], note: 'This overview describes development scope; no unverified ignition or performance results are presented.'
  },
  aether: {
    category: '03 / PRESSURIZATION & TEAM LEADERSHIP', title: 'Aether Aerospace', subtitle: 'Helium pressurization & recapture', role: 'ROLE / Former engineering team lead',
    sections: [
      ['The purpose', 'Develop the pressurization system for a liquid bipropellant space-shot rocket, including work on helium recapture and pressurization.'],
      ['My contribution', 'Lead the engineering team working on pressurization, connecting technical decisions with the coordination needed to move a shared hardware project forward.'],
      ['Engineering scope', ['Helium supply and pressurization system development.', 'Helium recapture as part of the wider system effort.', 'Integration with the requirements of a liquid bipropellant vehicle.', 'Team coordination and communication around engineering decisions.']],
      ['The systems lesson', 'Propulsion hardware depends on the systems around it. Pressurization work requires attention to how upstream supply decisions affect the rest of the vehicle, while technical leadership requires keeping the team aligned on that system view.']
    ], note: 'This project summary reflects the role and scope shared for the portfolio; no flight outcome is implied.'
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
