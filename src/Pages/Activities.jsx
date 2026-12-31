import "./Activities.css"
import Footer from '../components/Footer/Footer'
import { useState } from "react"
import { useGSAP } from "@gsap/react";
import gsap from "gsap/all";

const Activities = () => {
  const [popup, setPopup] = useState("");

  const [transactions, setTransactions] = useState(
    [
      {
        "date": "1st sep 2014",
        "data": [
          {
            "type": "income",
            "productID": "",
            "img": "/img (1).png",
            "action": "+ksh20,000 item sold"
          },
          {
            "type": "expense",
            "productID": "",
            "action": "-ksh20,000 withdrawn"
          },
          {
            "type": "expense",
            "productID": "",
            "action": "-ksh950 withdrawn to m-pesa"
          },
          {
            "type": "income",
            "productID": "",
            "img": "/img (4).png",
            "action": "+ksh20,000 item sold"
          }
        ]
      },
      {
        "date": "28st jan 2015",
        "data": [
          {
            "type": "expense",
            "productID": "",
            "img": "/img (4).png",
            "action": "+ksh20,000 item sold"
          },
          {
            "type": "expense",
            "productID": "",
            "img": "/img (1).png",
            "action": "+ksh20,000 item sold"
          },
          {
            "type": "income",
            "productID": "",
            "img": "/img (2).png",
            "action": "+ksh20,000 item sold"
          },
          {
            "type": "income",
            "productID": "",
            "img": "/img (3).png",
            "action": "+ksh20,000 item sold"
          }
        ]
      },
      {
        "date": "5th june 2015",
        "data": [
          {
            "type": "income",
            "productID": "",
            "action": "+ksh20,000 deposited"
          },
          {
            "type": "expense",
            "productID": "",
            "img": "/img (2).png",
            "action": "-ksh20,000 item sold"
          },
          {
            "type": "expense",
            "productID": "",
            "action": "-ksh20,000 item sold"
          },
          {
            "type": "income",
            "productID": "",
            "action": "+ksh20,000 item sold"
          }
        ]
      }
    ]
  )

  useGSAP(()=>{
          {popup ? gsap.from("#popup",{
              scale: 0,
              duration: 0.5,
              ease: "expo",
          }): ""}
      },[popup])
  return (
    <>
      <div className="activities">
        <div id="activities">
            <div className="circles">
                <div className="circle"></div>
                <div className="circle"></div>
                <div className="circle"></div>
            </div>

            <div className="balance">
                <p>current balance:</p>
                <h1>ksh5,000,000 <span>+ksh2000</span></h1>
            </div>

            <div className="payment-method">
              <p>m-pesa :</p>
              <h3>0701-112-334</h3>
            </div>

            <div className="buttons">
              <div className="button deposit" onClick={()=>{setPopup("deposit")}}>deposit</div>
              <div className="button withdraw" onClick={()=>{setPopup("withdraw")}}>withdraw</div>
            </div>
        </div>

        <div className="quick-actions">
          <h3>Quick actions</h3>
          <div className="actions">
            <div className="action">
              <h4>add card</h4>
            </div>

            <div className="action">
              <h4>add card</h4>
            </div>

            <div className="action">
              <h4>add card</h4>
            </div>

            <div className="action">
              <h4>add card</h4>
            </div>
          </div>
        </div>

        <div id="transactions">
          <h2>Transactions</h2>

          <div className="transactions">
            <div className="transactions-heading">
              <p>view all your transactions from here</p>
              <div className="button">clear</div>
            </div>
            {
              transactions.map((transactions,i)=>(
                <div key={i}>
                  <div className="date">
                    <p>{transactions.date}</p>
                  </div>
                    {transactions.data.map((transaction,i)=>(
                      <div key={i} className={transaction.type == "expense" ? "transaction expense" : "transaction"}>
                        {transaction.img ? <img src={transaction.img} alt="product" /> : ""}
                        <div className="price">{transaction.action}</div>
                      </div>
                    ))}
                </div>
              ))
            }
          </div>
          
        </div>
      </div>

      {popup ? 
      <div className="popup">
        <div id="popup">
          <h3>{popup}</h3>
          <input type="number" placeholder="Enter amount in ksh"/>
          <div className="buttons">
            <div className="button cancel" onClick={()=>{setPopup("")}}>cancel</div>
            <div className="confirm button">confirm</div>
          </div>
        </div>
      </div>: ""}
      <Footer />
    </>
  )
}

export default Activities
