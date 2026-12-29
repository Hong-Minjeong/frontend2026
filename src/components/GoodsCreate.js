import axios from 'axios';
import React, { useContext,useState } from 'react';
import { AlterContext } from '../AlterContext';
import { useNavigate } from 'react-router';

function GoodsCreate() {
  const { refreshCounts } = useContext(AlterContext);

  // 상태값을 관리하기 위한 함수
  const [form,setForm] = useState({
    g_code:'',
    g_name:'',
    g_cost:''
  });

  const navigate = useNavigate();

  // 사용자가 값을 입력할 때 입력하면 발생되는 함수 (값 저장용)
  const handleChange=(e)=>{
    const { name, value } = e.target;
    setForm({
      ...form, //기존 배열값이 새 값 추가
      [name]:value
    });
  };

  // 사용자가 등록하면 호출되는 함수
  const handleSubmit = (e) => {
    e.preventDefault();

    // 비동기 함수로 백엔드에 자료를 넘겨 답을 받음
    axios.post(`https://port-0-hanatour-back-my70aku36714af30.sel3.cloudtype.app/goods`, form)
    .then(()=>{
      alert('상품 등록이 완료되었습니다.');
      refreshCounts();
      navigate('/goods'); //다시 상품 목록 페이지로 이동
    })
    .catch(err=>{console.log(err); alert('상품등록에 실패하였습니다.');})

  }

  return (
    <>
      <section>
        <h2>Goods DB입력을 위한 페이지</h2>
        <form name="상품등록" onSubmit={handleSubmit}>
          <p><label htmlFor="g_code">상품코드: </label>
          <input type="text" id='g_code' name='g_code' value={form.g_code} onChange={handleChange} required/></p>
          <p><label htmlFor="g_name">상품명: </label>
          <input type="text" id='g_name' name='g_name' value={form.g_name} onChange={handleChange} required/></p>
          <p><label htmlFor="g_cost">상품가격: </label>
          <input type="number" id='g_cost' name='g_cost' value={form.g_cost} onChange={handleChange} required/></p>

          <p><button type='submit'>신규 상품 등록하기</button></p>
        </form>

      </section>
    </>
  )
}

export default GoodsCreate