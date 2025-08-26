import React, { useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import { App, URLOpenListenerEvent } from '@capacitor/app';

const AppUrlListener: React.FC = () => {
  const history = useHistory();
  console.log('AppUrlListener component mounted');
  console.log('AppUrlListener history:', history);

  useEffect(() => {
    const checkInitialUrl = async () => {
      // Get the initial URL
      const initialUrl = await App.getLaunchUrl();
      if (initialUrl && initialUrl.url) {
        console.log('Initial launch URL:', initialUrl.url);
        handleUrl(initialUrl.url);
      } else {
        console.log('No initial launch URL');
      }
    };

    const setupListeners = async () => {
      console.log('Setting up appUrlOpen listener');
      const listener = await App.addListener('appUrlOpen', (event: URLOpenListenerEvent) => {
        console.log('appUrlOpen event triggered:', event.url);
        handleUrl(event.url);
      });

      console.log('appUrlOpen listener set up');

      // Listen for custom URL event from AppDelegate.swift
      const customListener = () => {
        const handleCustomUrl = (event: Event) => {
          const customEvent = event as CustomEvent<URL>;
          const url = customEvent.detail;
          console.log('Custom appUrlOpen event triggered:', url.toString());
          handleUrl(url.toString());
        };

        window.addEventListener('AppUrlOpen', handleCustomUrl);

        return () => {
          window.removeEventListener('AppUrlOpen', handleCustomUrl);
        };
      };

      // Return cleanup function
      return () => {
        listener.remove();
        customListener();
      };
    };

    const handleUrl = (url: string) => {
      console.log('Handling URL:', url);
      const slug = url.split('myapp://').pop();
      console.log('Parsed slug:', slug);
      if (slug) {
        history.push(slug);
        console.log('Navigated to:', slug);
      } else {
        console.log('No slug found in URL');
      }
    };

    checkInitialUrl();
    const cleanupListeners = setupListeners();

    // Add listener for URL changes within the app
    const unlisten = history.listen((location, action) => {
      console.log(`URL changed to: ${location.pathname}${location.search}`);
    });

    // Cleanup listeners on unmount
    return () => {
      cleanupListeners.then(cleanup => cleanup());
      unlisten();
    };
  }, [history]);

  return null;
};

export default AppUrlListener;

export {};
