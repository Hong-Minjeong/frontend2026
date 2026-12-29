import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react'
import newIcon from '../components/assets/images/icon_new.gif';
import { AlterContext } from '../AlterContext';

function QuestionList() {
  const {setQuestionCount}= useContext(AlterContext);

  const [data, setData] = useState([]);
  const [inputKeyword, setInputKeyword] = useState('');
  const [keyword, setKeyword] = useState('');
  // 검색
  const handleSearch = () => {
    setKeyword(inputKeyword); //검색어 저장
    setCurrentPage(1); //첫페이지부터 검색 가능하게
  }

  // 검색어가 포함된 데이터만 필터링하기
const filteredData = data.filter(item =>
  [item.name, item.phone, item.email, item.content].some(value =>
    String(value ?? '').toLowerCase().includes(keyword.trim().toLowerCase())
  )
);

  //엔터키를 눌러도 검색기능이 동작되도록 하기
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  }
  // 문의하기 db에 등록된 글 조회하여 가져오기
  const loadData = () => {
    axios.get('https://port-0-hanatour-back-my70aku36714af30.sel3.cloudtype.app/api/question')
      .then(res => {setData(res.data); setQuestionCount(res.data.length)})
      .catch(err => console.log(err))
  }

  // 현재 컴포넌트 실행 시 한번만 데이터 불러오기
  useEffect(() => {
    loadData();
  }, []);

  // 날짜 데이터에서 시간을 뺀 날짜만 표시하기
  const formatDate = (date) => {
    const d = new Date(date);
    return d.toLocaleDateString('Ko-KR');
  }

  // 오늘날짜인 경우에만 'new' 아이콘 나오게 하기
  const today = new Date().toLocaleDateString('Ko-KR');

  const [currentpage, setCurrentPage] = useState(1);
  const itemPerPage = 5;
  const indexOfLast = currentpage * itemPerPage;
  const indexOfFirst = indexOfLast - itemPerPage;

const currentItems = filteredData.slice(indexOfFirst, indexOfLast);
const totalpage = Math.ceil(filteredData.length / itemPerPage);
  let lastPage = Math.min(totalpage, Math.max(5, currentpage + 2));
  let startPage = Math.max(1, lastPage - 4);

  const pageNumbers = Array.from({ length: Math.max(0, lastPage - startPage + 1) }, (_, i) => startPage + i);

  // 글자 수가 max보다 길면 잘라서 ... 붙이기
  const cutText = (text, max = 20) => {
    if (!text) return '';
    return text.length > max ? text.slice(0, max) + '...' : text;
  }

  return (
    <section className='q_list'>
      <h2>관리자 페이지 - 문의하기</h2>

      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>이름</th>
            <th>연락처</th>
            <th>이메일</th>
            <th>문의내용</th>
            <th>접수날짜</th>
          </tr>
        </thead>
        <tbody>
          {currentItems.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.phone}</td>
              <td>{item.email}</td>
              <td>
                {cutText(item.content, 20)}
                {formatDate(item.date) === today && <img src={newIcon} className='icon_new' alt='신규 글' />}
              </td>
              <td>{formatDate(item.date)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* 페이지 네이션 */}


      <div className='pagination' style={{ textAlign: 'center', width: "760px" }}>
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
            }}>{number}</button>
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
          placeholder='이름, 연락처, 이메일, 내용 검색'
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
      </div>
    </section>
  )
}

export default QuestionList