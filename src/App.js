import logo from "./logo.svg";
import "./App.css";
import React from "react";

class App extends React.Component {
  constructor() {
    super();
  }
  render() {
    return (
      <>
        <div className="conteiner py-5">
          <div className="row">
            <div className="col-12 text-center">
              <h1 className="fw-bold">FEEDUITEUN APPS</h1>
              <hr className="w-75 mx-auto" />
              <h2 className="fw-bold">Rp.1.500.00,-</h2>;
              <span className="title">Sisa uang kami tersisa 75% lagi</span>
            </div>
          </div>

          <div className="row">
            <div className="col-6 ">
              <div className="card-wraper"></div>
              <div className="icon-wrapper">
                <i class="bi bi-wallet"></i>
              </div>
              <spam className="title">Pemasukan</spam>
              <h3>Rp. 2.000.000,-</h3>
              <div>
                <spam className="title text-ungu">50</spam>
                <spam>Transaksi</spam>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-12 d-flex justify-content-between align-items-center">
              <h2>Ringkasan Transaksi</h2>
              <div className="wrapper-buttom d-flex">
                <button>
                  Pemasukan<i class="bi bi-plus-circle-fill"></i>
                </button>
                <button>
                  pengeluaran<i class="bi bi-dash-circle-fill"></i>
                </button>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-12 d-flex justify-content-between align-items-center">
              <div className="d-flex align-items-center">
                <div className="icon-wrapper">
                  <i class="bi bi-wallet"></i>
                </div>

                <div className="transaction">
                  <h6>Menerima Gajih</h6>
                  <span className="title">1 Juli 2022</span>
                </div>
              </div>
              <h5 className="money">Rp. 1.000.000</h5>
            </div>
          </div>
        </div>
      </>
    );
  }
}

export default App;
