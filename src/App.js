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
  const { goodsCount, fruitsCount, bookstoreCount, noodleCount,questionCount,join1Count, join2Count  } = React.useContext(AlterContext);

  const badgeStyle = {
    display: 'inline-block',
    marginLeft: 6,
    background: '#ff0000',
    color: '#ffffff',
    borderRadius: '50%',
    width: '22px',
    height: '22px',
    fontSize: '14px',
    textAlign: 'center',
    lineHeight: '22px',
    fontWeight: 'bold'
  }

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
                  Goods{goodsCount > 0 && (<span style={badgeStyle}>{goodsCount}</span>)}
                </Link>
              </li>
              <li>
                <Link to='/bookstore'>
                  Bookstore{bookstoreCount > 0 && (<span style={badgeStyle}>{bookstoreCount}</span>)}
                </Link>
              </li>
              <li>
                <Link to='/fruits'>
                  Fruits{fruitsCount > 0 && (<span style={badgeStyle}>{fruitsCount}</span>)}
                </Link>
              </li>
              <li>
                <Link to='/noodle'>
                  Noodle{noodleCount > 0 && (<span style={badgeStyle}>{noodleCount}</span>)}
                </Link>
              </li>
              <li><Link to='/login'>로그인 회원가입{join1Count > 0 && (<span style={badgeStyle}>{join1Count}</span>)}</Link></li>
              <li><Link to='/login2'>로그인2 회원가입{join2Count > 0 && (<span style={badgeStyle}>{join2Count}</span>)}</Link></li>
              <li>
                <Link to='/api/question'>
                  문의하기{questionCount > 0 && (<span style={badgeStyle}>{questionCount}</span>)}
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
