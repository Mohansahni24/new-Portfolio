import { useEffect } from 'react';
import $ from 'jquery';

export const useJQuery = (callback, dependencies = []) => {
  useEffect(() => {
    // Wait for DOM to be ready
    $(document).ready(() => {
      callback($);
    });
  }, dependencies);
};

// useEffect(() => {
//   $('.btn-trigger').off('click').on('click', function() {
//     $(this).toggleClass('active');
//     return false;
//   });
//   return () => $('.btn-trigger').off('click');
// }, []);