export function Tabs(props) {
  const { todos, selectedTab, setSelectedTab } = props;  

  const tabs = ["All", "Open", "Completed"]

  return (
    <nav className="tab-container">
      {tabs.map((tab, tabIndex) => {
            const numofTasks = tab === "All" ? 
                todos.length : 
                tab === "Completed" ? 
                    todos.filter(t => t.complete).length : 
                    todos.filter(t => !t.complete).length

            return (
                <button key={tabIndex} className={"tab-button" + (tab === selectedTab ? " tab-selected" : "")} 
                    onClick={() => setSelectedTab(tab)}>
                    <h4>{tab} <span>({numofTasks})</span></h4>
                </button>
            )
        })}
    </nav>
  )
}