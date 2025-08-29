"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import { doLogin } from "@/services/Web3Service";

export default function Home() {
  
  const { push } = useRouter();

  const [message, setMessage] = useState("");

  function btnLoginClick() {
    setMessage("Conectando na carteira... Aguarde!");
    doLogin()
      .then((account) => push("/create"))
      .catch((err) => {
        console.error(err);
        setMessage(err.message);
      });
  }

  return (
    <>
      <div className="container px-4 py-5">
        <div className="row flex-lg-row-reverse align-items-center g-5 py-5">
          <div className="col-6">
            <Image
              className="d-block mx-lg-auto img-fluid"
              src={"/assets/images/donation.jpg"}
              alt="Donation Image"
              width={700}
              height={500}
            />
          </div>
          <div className="col-6">
            <h1 className="display-5 fw-bold text-body-emphasis lh-1 mb-3">
              Donate Crypto
            </h1>
            <p className="lead">Sua plataforma descentralizada de doações.</p>
            <p className="lead">
              Autentique-se com sua carteira e crie sua campanha.
            </p>
            <p className="lead mb-3">
              Para doações, use o link da campanha já existente.
            </p>
            <div className="d-flex justify-content-start mt-5">
              <button
                type="button"
                className="btn btn-primary btn-lg px-4 me-2 col-12"
                onClick={btnLoginClick}
              >
                <Image
                  className="me-2"
                  src={"/assets/images/metamask.svg"}
                  alt="Metamask Logo"
                  width={64}
                  height={64}
                />
                Conectar com a metamask
              </button>
            </div>
            {
              message
              ? <div className="alert alert-success p-3 col-12 mt-3" role="alert">{message}</div>
              : <></>
            }                        
          </div>
        </div>
      </div>
    </>
  );
}
