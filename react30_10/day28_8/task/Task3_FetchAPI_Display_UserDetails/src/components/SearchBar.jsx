import React from "react";
//const SearchBar = () => {
const SearchBar = ({search,handleSearch,sort,setSort,handleRefresh,searchRef}) => {
 
return (
    <>
    <input ref={searchRef}  type="text" placeholder="Search User..." value={search} onChange={(e) => handleSearch(e.target.value)} />
      <select value={sort} onChange={(e) => setSort(e.target.value)}>
        <option value="A-Z">A-Z</option>
        <option value="Z-A">Z-A</option>
      </select>
    <button onClick={handleRefresh}>Refresh</button>
    </>
  );
};

export default React.memo(SearchBar);
