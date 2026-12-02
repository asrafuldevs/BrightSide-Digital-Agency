import { TooltipProvider } from '@/components/ui/tooltip';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router/dom';
import { Toaster } from 'sonner';
import { ThemeProvider } from './components/theme-provider';
import './index.css';
import router from './routes/router';

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <ThemeProvider defaultTheme='dark' storageKey='vite-ui-theme'>
            <TooltipProvider>
                <Toaster position='top-right' richColors />
                <RouterProvider router={router} />
            </TooltipProvider>
        </ThemeProvider>
    </React.StrictMode>
);
