import { useState } from "react";
import data from "./data";
import "./style.css";
function Accordian() {
  const [selected, setSelected] = useState(null);
  const [enableMultiSelection, setEnableMultiSelection] = useState(false);
  const [multiple, setMultiple] = useState([]);

  let handleSingleSelection = (getCurrentId) => {
    setSelected(getCurrentId === selected ? null : getCurrentId);
  };

  let handleMultiSelection = (getCurrentId) => {
    let cpyMultiple = [...multiple];
    const findIndexOfCurrentId = cpyMultiple.indexOf(getCurrentId);
    findIndexOfCurrentId ===-1 ? cpyMultiple.push(getCurrentId) :cpyMultiple.splice(findIndexOfCurrentId,1);
    setMultiple(cpyMultiple);
    console.log(multiple)
  };
  return (
    <div className="wrapper">
      <div className="accordion-container">
        <div className="accordion-header">
          <div>
            <p className="eyebrow">FAQ</p>
            <h1>Frequently Asked Questions</h1>
          </div>
          <button
            type="button"
            className={enableMultiSelection ? "mode-button active" : "mode-button"}
            onClick={() => setEnableMultiSelection(!enableMultiSelection)}
            aria-pressed={enableMultiSelection}
          >
            {enableMultiSelection ? "Multiple on" : "Enable multiple"}
          </button>
        </div>

        <div className="accordian">
          {data && data.length > 0 ? (
            data.map((dataItem) => {
              const isOpen = enableMultiSelection
                ? multiple.indexOf(dataItem.id) !== -1
                : selected === dataItem.id;

              return (
                <div className={isOpen ? "item open" : "item"} key={dataItem.id}>
                  <button
                    type="button"
                    onClick={
                      enableMultiSelection
                        ? () => handleMultiSelection(dataItem.id)
                        : () => handleSingleSelection(dataItem.id)
                    }
                    className="title"
                    aria-expanded={isOpen}
                  >
                    <h3>{dataItem.question}</h3>
                    <span aria-hidden="true">+</span>
                  </button>

                  <div className="content">
                    <p>{dataItem.answer}</p>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="empty">No data found</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Accordian;
