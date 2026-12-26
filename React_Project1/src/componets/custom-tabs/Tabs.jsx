import React from "react";
import { useState } from "react";

const Tabs = ({ tabsContent, onChange }) => {
  const [currentTabIndex, setCurrentTabIndex] = useState(0);
  let handleOnClick = (getCurrentIndex) =>{
    setCurrentTabIndex(getCurrentIndex);
    onChange(getCurrentIndex);
  }
  return (
    <div className="mx-auto mt-10 w-full max-w-3xl px-4">
      <div className="flex flex-wrap gap-2 rounded-t-2xl border border-slate-200 bg-slate-100 p-2 dark:border-slate-700 dark:bg-slate-900">
        {tabsContent.map((tabItem,index) => (
          <div
            onClick={() => handleOnClick(index)}
            key={tabItem.lable}
            className={`cursor-pointer rounded-xl px-5 py-3 text-sm font-semibold transition-colors sm:text-base ${
              currentTabIndex === index
                ? "bg-indigo-600 text-white shadow-md"
                : "text-slate-600 hover:bg-white hover:text-indigo-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-indigo-300"
            }`}
          >
            <span>{tabItem.lable}</span>
          </div>
        ))}
      </div>
      <div className="min-h-40 rounded-b-2xl border border-t-0 border-slate-200 bg-white p-6 text-slate-800 shadow-lg dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100">
        {tabsContent[currentTabIndex] && tabsContent[currentTabIndex].content}
      </div>
    </div>
  );
};

export default Tabs;
