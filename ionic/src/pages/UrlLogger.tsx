import React, { useEffect } from 'react';
import { useHistory } from 'react-router-dom';

const UrlLogger: React.FC = () => {
  const history = useHistory();

  useEffect(() => {
    console.log('Current URL:', history.location.pathname + history.location.search);

    const unlisten = history.listen((location) => {
      console.log('Current URL:', location.pathname + location.search);
    });

    return () => {
      unlisten();
    };
  }, [history]);

  return null;
};

export default UrlLogger;
