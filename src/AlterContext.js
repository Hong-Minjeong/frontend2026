import axios from 'axios';
import React, { createContext, useEffect, useState } from 'react';

// 콘텍스트 생성 - 공유할 데이터 공간(컨텍스트)을 생성합니다.
export const AlterContext = createContext();

//Provider - 전역변수를 전달하기 위한 함수(부모)
function AlterProvider({ children }) {
  const [goodsCount, setGoodsCount] = useState(0);
  const [fruitsCount, setFruitsCount] = useState(0);
  const [bookstoreCount, setBookStoreCount] = useState(0);
  const [noodleCount, setNoodleCount] = useState(0);
  const [questionCount, setQuestionCount] = useState(0);
  const [join2Count, setJoin2Count] = useState(0);
  const [join1Count, setJoin1Count] = useState(0);

  const getCount = (dbName, setFunction) => {
    axios.get(`http://localhost:9070/${dbName}`)
      .then(res => setFunction(res.data.length))
      .catch(err => console.log('상품개수 조회 실패: ', err));
  };

  // 전체 개수를 다시 불러오는 함수
  const refreshCounts = () => {
    getCount('goods', setGoodsCount);
    getCount('book_store', setBookStoreCount);
    getCount('fruits', setFruitsCount);
    getCount('noodle', setNoodleCount);
    getCount('api/question', setQuestionCount);
    getCount('users', setJoin1Count);
    getCount('users2', setJoin2Count);
  };

  // 처음 화면이 열릴 때 한 번 실행
  useEffect(() => {
    refreshCounts();
  }, []);

  return (
    <AlterContext.Provider value={{
      goodsCount, setGoodsCount, //전달할 변수와 함수명
      fruitsCount, setFruitsCount,
      bookstoreCount, setBookStoreCount,
      noodleCount, setNoodleCount,
      questionCount, setQuestionCount, 
      join2Count,setJoin2Count,
      join1Count, setJoin1Count,
      refreshCounts
    }}>
      {children}
    </AlterContext.Provider>
  )
}

export default AlterProvider