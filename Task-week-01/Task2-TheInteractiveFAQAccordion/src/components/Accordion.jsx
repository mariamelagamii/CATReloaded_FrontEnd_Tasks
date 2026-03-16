import { useState } from "react";
function Accordion({ data }) {
    const [activeItems, setActiveItems] = useState([]);
    const [allowMultiple, setAllowMultiple] = useState(false);
    function toggleItem(id) {
        setActiveItems((prev) => {
            if (prev.includes(id)) {
                return prev.filter((itemId) => itemId !== id);
            } else {
                if (allowMultiple) {
                    return [...prev, id];
                } else {
                    return [id];
                }
            }
        });
    }
    return (
        <div className=" bg-gray-800 rounded-xl  p-6">
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center">
                    <input
                        className="w-4 h-4 "
                        type="checkbox"
                        id="multi-expand" checked={allowMultiple} onChange={() => setAllowMultiple(!allowMultiple)} />
                    <label className="ml-2 text-sm text-gray-300" htmlFor="multi-expand">Allow multiple open</label>
                </div>
                <button className="bg-purple-600 px-3 py-2 hover:bg-purple-700 rounded-md text-sm disabled:cursor-not-allowed disabled:opacity-50" onClick={() => setActiveItems([])}
                    disabled={activeItems.length === 0}>Collapse All</button>
            </div>
            <div className="space-y-3">
                {data.map((item) => (
                    <div key={item.id} className="border border-gray-700 rounded-lg">
                        <button
                            className="w-full flex justify-between items-center p-4 bg-gray-700 hover:bg-gray-600 cursor-pointer transition-colors duration-200"
                            onClick={() => toggleItem(item.id)}
                        >
                            <span className="font-medium text-gray-100 "> {item.question}</span>
                            <span className={`text-gray-400 transform transition-transform duration-300 ${activeItems.includes(item.id) ? 'rotate-180' : ''} `}>▼</span>
                        </button>
                        <div className={`grid transition-all duration-300 ease-in-out ${activeItems.includes(item.id) ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                            <div className="overflow-hidden"><div className="p-4 text-gray-300">
                                {item.answer}
                            </div></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Accordion
