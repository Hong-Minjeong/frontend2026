import React, { useState, useEffect, useContext } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router';
import { AlterContext } from '../AlterContext';


// useNavigate : 사용자가 주소 입력해도 들어올 수 있게?

function Goods() {

  const {setGoodsCount,refreshCounts} = useContext(AlterContext);

  // 검색기능을 위한 상태 변수 추가
  // 검색 입력용(타이핑)
  const [inputKeyword, setInputKeyword] = useState('');

  // 실제 검색에 사용될 키워드
  const [keyword, setKeyword] = useState('');

  // json 데이터 값, url 주소값 변수
  const [data, setData] = useState([]);
  const navigate = useNavigate(); //url 주소를 가져오기 위함

  // 검색
  const handleSearch = () => {
    setKeyword(inputKeyword); //검색어 저장
    setCurrentPage(1); //첫페이지부터 검색 가능하게
  }

  // 검색 초기화
  const handleReset = () => {
    setInputKeyword('');
    setKeyword('');
    setCurrentPage(1);
  }

  // 검색어가 포함된 데이터만 필터링하기
  const filteredData = data.filter(item => item.g_name.toLowerCase().includes(keyword.toLowerCase()));

  //엔터키를 눌러도 검색기능이 동작되도록 하기
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  }

  //페이지네이션
  const [currentpage, setCurrentPage] = useState(1); //초기값
  const itemPerPage = 5; //한 페이지에 보여줄 페이지 개수

  // 1. 상품 리스트 조회하기(출력)
  const loadData = () => {
    axios.get('https://port-0-hanatour-back-my70aku36714af30.sel3.cloudtype.app/goods')
      .then(res => {
        setData(res.data);
        setGoodsCount(res.data.length); //개수를 먼저 구해야 출력 가능
        console.log(res.data);
      })
      .catch(err => {console.log(err); alert('조회 실패')});
  }

  useEffect(() => {
    loadData();
  }, []);

  // 삭제를 위한 함수
  //매개변수로 g_code값을 받는다.
  const deleteData = (g_code) => {
    if (window.confirm('정말 삭제하시겠습니까?')) {
      axios.delete(`https://port-0-hanatour-back-my70aku36714af30.sel3.cloudtype.app/goods/${g_code}`)
        .then(() => {
          alert('데이터가 성공적으로 삭제되었습니다.');
          loadData(); //데이터 삭제가 이루어지면 목록을 다시 갱신
          refreshCounts();
        })
        .catch(err => {console.log(err); alert('삭제 실패')})
    }
  }

  // 현재 게시물 개수 
  const indexOfLast = currentpage * itemPerPage;
  // 현재 페이지의 첫 인덱스 번호를 계싼
  const indexOfFirst = indexOfLast - itemPerPage;
  // data 배열 중 현재 페이지에 해당하는 부분만 잘라냅니다.
  // const currentItems = data.slice(inexOfFirst, indexOfLast);

  // 전체 페이지 수 totalpage = Math.ceil(13/5), 무조건 올림
  // const totalpage = Math.ceil(data.length / itemPerPage);

  // 필터링된 데이터
  const currentItems = filteredData.slice(indexOfFirst, indexOfLast);
  const totalpage = Math.ceil(filteredData.length / itemPerPage);

  let lastPage = Math.min(totalpage, Math.max(5, currentpage + 2));
  let startPage = Math.max(1, lastPage - 4);

  const pageNumbers = Array.from({ length: Math.max(0, lastPage - startPage + 1) }, (_, i) => startPage + i);

  return (
    <section className='sectionW'>
      <h2>1. Goods DB 입력(C), 출력(R), 수정(U), 삭제(D)</h2>
      <p>MySQL DB에 있는 자료를 출력(SELECT)하고, 자료입력(INSERT), 삭제(DELETE), 수정(UPDATE) 실습하기 - C, R, U, D</p>
      <br></br>

      <h3>기능 추가사항</h3>
      <ol>
        <li>1. create 메뉴 : 새로운 페이지로 이동하여 자료 입력할 수 있도록 함.</li>
        <li>2. update 메뉴 : 수정 페이지로 이동하여 자료 수정할 수 있도록 함</li>
        <li>3. delete 메뉴 : 해당 id값에 일치하는 자료삭제 요청(axios.delete)</li>
        <li>4. 삭제 후 목록을 다시 불러오기(자동갱신)</li>
        <li>5. 페이지네이션(Pagination)</li>
        <li>6. 글등록, 삭제시 해당 상태값을 불러와 ConText 표시하기</li>
      </ol>

      <br></br>
      <table className='data_list'>
        <thead>
          <tr>
            <th>코드번호</th>
            <th>상품명</th>
            <th>상품가격</th>
            <th>편집</th>
          </tr>
        </thead>
        <tbody>
          {/* map 함수로 데이터 출력 */}
          {/* {data.map((item)=>( */}
          {currentItems.map(item => (
            <tr key={item.g_code}>
              <td>{item.g_code}</td>
              <td>{item.g_name}</td>
              <td>{Number(item.g_cost).toLocaleString()}</td>

              <td>
                <button className='btn update_btn' onClick={() => navigate(`/goods/${item.g_code}`)}>수정</button>
                &nbsp;
                <button className='btn del_btn' onClick={() => deleteData(item.g_code)}>삭제</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className='pagenationWrap'>
        <button
          disabled={currentpage <= 1}
          onClick={() => setCurrentPage(currentpage - 1)}
          className='pagenationBtn'
          style={currentpage > 1 ? { backgroundColor: '#4caf50', color: '#fff', cursor: 'pointer' } : { cursor: 'not-allowed', opacity: 0.6 }}
        >이전</button>
        {pageNumbers.map(number => (
          <button key={number}
            aria-current={currentpage === number ? 'page' : undefined}
            onClick={() => setCurrentPage(number)}
            style={{
              marginRight: '5px',
              backgroundColor: currentpage === number ? '#4caf50' : '#f0f0f0',
              color: currentpage === number ? "#fff" : '#000',
              padding: '5px 10px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >{number}</button>
        ))}

        <button
          disabled={currentpage >= totalpage}
          onClick={() => setCurrentPage(currentpage + 1)}
          className='pagenationBtn'
          style={currentpage < totalpage ? { backgroundColor: '#4caf50', color: '#fff', cursor: 'pointer' } : { cursor: 'not-allowed', opacity: 0.6 }}
        >다음</button>
      </div>

      {/* 검색 박스 */}
      <div className='search_box'>
        <input type="search"
          placeholder='상품명 검색'
          value={inputKeyword}
          onChange={(e) => { setInputKeyword(e.target.value) }}
          onKeyDown={handleKeyDown}
          style={{
            width: '250px',
            padding: '8px',
            border: '1px solid #ccc',
            borderRadius: '4px',
          }}
        />
        <button style={{
          marginLeft: '10px',
          padding: '8px 15px',
          border: '1px solid #ccc',
          borderRadius: '4px',
          backgroundColor: '#4caf50',
          color: '#fff',
          cursor: 'pointer'
        }} onClick={handleSearch}>검색</button>
        <button type='button' style={{
          marginLeft: '6px',
          padding: '8px 15px',
          border: '1px solid #ccc',
          borderRadius: '4px',
          backgroundColor: '#666',
          color: '#fff',
          cursor: 'pointer'
        }} onClick={handleReset}>초기화</button>
      </div>

      <div>
        <button onClick={() => navigate(`/goodscreate`)} className='btn create'>상품등록</button>
      </div>
    </section>
  )
}

export default Goods