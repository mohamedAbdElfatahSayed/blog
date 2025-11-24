import "./pagination.css"
const Pagination = ({ currentPage, setCurrentPage, pages }) => {
    const genratePage=[];
    for(let i=1;i<=pages;i++){
        genratePage.push(i)
    }

    return (
        <div className="pagination">
            <button disabled={currentPage===1} onClick={()=>setCurrentPage(currentPage-1)} className="previous">previous</button>
            {
                genratePage.map(page =>
                    <div onClick={()=>setCurrentPage(page)} key={page} className={`page-number ${currentPage===page?"page active":"page"}`}>
                        {page}
                    </div>
                )
            }
            <button disabled={currentPage===pages} onClick={()=>setCurrentPage(currentPage+1)} className="next">next</button>
        </div>
      );
}
 
export default Pagination;