import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router';
import Main from './components/Main.js'
import Goods from './components/Goods.js'
import GoodsCreate from './components/GoodsCreate.js'
import GoodsUpdate from './components/GoodsUpdate.js'
import Bookstore from './components/Bookstore.js'
import BookCreate from './components/BookstoreCreate.js'
import BookUpdate from './components/BookstoreUpdate.js'
import Fruits from './components/Fruits.js'
import FruitsCreate from './components/FruitsCreate.js'
import FruitsUpdate from './components/FruitsUpdate.js'
import Noodle from './components/Noodle.js'
import NoodleCreate from './components/NoodleCreate.js'
import NoodleUpdate from './components/NoodleUpdate.js'

import Login from './components/Login.js'
import Join from './components/Join.js'
import Login2 from './components/Login2.js'
import Join2 from './components/Join2.js'
import Question from './components/Question.js'

import AlterProvider, { AlterContext } from './AlterContext.js';

// 자식 콤포넌트
function AppContent() {
  const { goodsCount, fruitsCount, bookstoreCount, noodleCount, questionCount, join1Count, join2Count } = React.useContext(AlterContext);

  return (
    <>
      <BrowserRouter>
        <header>
          <h1>Frontend(React) + Backend(Mysql) Setting, DB 데이터 입력(C), 수정(U), 출력(R), 삭제(D)</h1>
          <nav>
            <ul>
              <li><Link to='/'>Main</Link></li>
              <li>
                <Link to='/goods'>
                  Goods{goodsCount > 0 && (<span className='nav_badge' aria-label={`총 ${goodsCount}건`}>{goodsCount}</span>)}
                </Link>
              </li>
              <li>
                <Link to='/bookstore'>
                  Bookstore{bookstoreCount > 0 && (<span className='nav_badge' aria-label={`총 ${bookstoreCount}건`}>{bookstoreCount}</span>)}
                </Link>
              </li>
              <li>
                <Link to='/fruits'>
                  Fruits{fruitsCount > 0 && (<span className='nav_badge' aria-label={`총 ${fruitsCount}건`}>{fruitsCount}</span>)}
                </Link>
              </li>
              <li>
                <Link to='/noodle'>
                  Noodle{noodleCount > 0 && (<span className='nav_badge' aria-label={`총 ${noodleCount}건`}>{noodleCount}</span>)}
                </Link>
              </li>
              <li><Link to='/login'>로그인 회원가입{join1Count > 0 && (<span className='nav_badge' aria-label={`총 ${join1Count}명`}>{join1Count}</span>)}</Link></li>
              <li><Link to='/login2'>로그인2 회원가입{join2Count > 0 && (<span className='nav_badge' aria-label={`총 ${join2Count}명`}>{join2Count}</span>)}</Link></li>
              <li>
                <Link to='/api/question'>
                  문의하기{questionCount > 0 && (<span className='nav_badge' aria-label={`총 ${questionCount}건`}>{questionCount}</span>)}
                </Link>
              </li>
            </ul>
          </nav>
        </header>
        <main>
          <Routes>
            <Route path='/' element={<Main />}></Route>
            <Route path='/goods' element={<Goods />}></Route>
            <Route path='/goodscreate' element={<GoodsCreate />}></Route>
            <Route path='/goods/:g_code' element={<GoodsUpdate />}></Route>
            <Route path='/bookstore' element={<Bookstore />}></Route>
            <Route path='/bookstorecreate' element={<BookCreate />}></Route>
            <Route path='/bookstore/:CODE' element={<BookUpdate />}></Route>
            <Route path='/fruits' element={<Fruits />}></Route>
            <Route path='/fruitscreate' element={<FruitsCreate />}></Route>
            <Route path='/fruits/:num' element={<FruitsUpdate />}></Route>
            <Route path='/noodle' element={<Noodle />}></Route>
            <Route path='/noodlecreate' element={<NoodleCreate />}></Route>
            <Route path='/noodle/:num' element={<NoodleUpdate />}></Route>
            <Route path='/login' element={<Login />}></Route>
            <Route path='/login2' element={<Login2 />}></Route>
            <Route path='/register' element={<Join />}></Route>
            <Route path='/register2' element={<Join2 />}></Route>
            <Route path='/api/question' element={<Question />}></Route>
            <Route path='*' element={
              <section>
                <h2>페이지를 찾을 수 없습니다.</h2>
                <p>요청하신 경로가 존재하지 않거나 아직 준비 중입니다.</p>
                <p><Link to='/'>메인으로 이동</Link></p>
              </section>
            }></Route>
          </Routes>
        </main>
        <footer>
          <address>Copyright&copy;2026 React Frontend_Backend + MySQL allrights reserved.</address>
        </footer>
      </BrowserRouter>
    </>
  );
}

// 부모 콤포넌트
function App() {
  return (
    <AlterProvider>
      <AppContent />
    </AlterProvider>
  )
}

export default App;
