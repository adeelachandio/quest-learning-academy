// @ts-ignore Missing React type declarations; install @types/react to resolve this properly.
import {createElement, StrictMode} from 'react';
// @ts-ignore Missing React DOM type declarations; install @types/react-dom to resolve this properly.
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
// @ts-ignore CSS side-effect imports are handled by the bundler.
import './index.css';

createRoot(document.getElementById('root')!).render(
  createElement(StrictMode, null, createElement(App)),
);
