"use client";
import Link from "next/link";

export default function HomePage() {

  return (

    <main className="container">

      <section className="card">

        <h1>Student Management System</h1>

        <p>Manage student records easily.</p>

        <Link href="/students">

          <button className="btn">
            Go to Students
          </button>

        </Link>

      </section>


      <style jsx>{`

        .container{
          min-height:100vh;
          display:flex;
          justify-content:center;
          align-items:center;
          background:#f4f6f9;
          padding:20px;
        }

        .card{
          background:white;
          padding:40px;
          border-radius:10px;
          text-align:center;
          box-shadow:0 4px 15px rgba(0,0,0,0.1);
          max-width:400px;
          width:100%;
        }

        h1{
          margin-bottom:10px;
          color:#1e3a8a;
        }

        p{
          margin-bottom:25px;
          color:#555;
        }

        .btn{
          background:#2563eb;
          color:white;
          border:none;
          padding:12px 25px;
          border-radius:6px;
          font-size:16px;
          cursor:pointer;
          transition:0.3s;
        }

        .btn:hover{
          background:#1e40af;
        }

        /* Responsive */

        @media (max-width:600px){

          .card{
            padding:25px;
          }

          h1{
            font-size:22px;
          }

          .btn{
            width:100%;
          }

        }

      `}</style>

    </main>

  );
}