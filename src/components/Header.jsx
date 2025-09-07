import React from "react";
import { Link, useLocation } from "react-router";

const Header = () => {
  const { pathname } = useLocation();
  return (
    <div class="text-sm font-medium text-center flex justify-center w-full px-12 py-4 text-gray-500 border-b border-gray-200 dark:text-gray-400 dark:border-gray-700">
      <ul className="flex flex-wrap -mb-px">
        <Link to={'/'} class="px-6">
          <li 
              className={`inline-block p-4 rounded-t-lg border-b-2 ${pathname === '/' ? 'text-blue-600 border-blue-600 active dark:text-blue-500 dark:border-blue-500' : 'border-transparent hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300'}`}
          >
            Debouncing without Data Fetching Libraries
          </li>
        </Link>
        <Link to={'/react-query'} class="px-6">
          <li
            className={`inline-block p-4 rounded-t-lg border-b-2 ${pathname === '/react-query' ? 'text-blue-600 border-blue-600 active dark:text-blue-500 dark:border-blue-500' : 'border-transparent hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300'}`}
            // aria-current="page"
          >
            Debouncing with React-Query
          </li>
        </Link>
        <Link to={'/rtk-query'} class="px-6">
          <li 
            className={`inline-block p-4 rounded-t-lg border-b-2 ${pathname === '/rtk-query' ? 'text-blue-600 border-blue-600 active dark:text-blue-500 dark:border-blue-500' : 'border-transparent hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300'}`}
          >
            Debouncing with RTK-Query
          </li>
        </Link>
      </ul>
    </div>
  );
};

export default Header;
