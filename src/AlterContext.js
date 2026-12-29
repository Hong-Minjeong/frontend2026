import React, { createContext, useCallback, useEffect, useState } from 'react';
import api from './api';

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

  // 전체 개수를 한 번에 다시 불러오는 함수 (/counts 전용 API 사용)
  const refreshCounts = useCallback(() => {
    api.get('/counts')
      .then(res => {
        const { goods, book_store, fruits, noodle, question, users, users2 } = res.data;
        setGoodsCount(goods);
        setBookStoreCount(book_store);
        setFruitsCount(fruits);
        setNoodleCount(noodle);
        setQuestionCount(question);
        setJoin1Count(users);
        setJoin2Count(users2);
      })
      .catch(err => console.log('상품개수 조회 실패: ', err));
  }, []);

  // 처음 화면이 열릴 때 한 번 실행
  useEffect(() => {
    refreshCounts();
  }, [refreshCounts]);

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