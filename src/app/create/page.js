"use client";

import { useState } from "react";
import { addCampaign, getLastCampaignId } from "@/services/Web3Service";

export default function Create() {

  const [message, setMessage] = useState("");
  const [campaign, setCampaign] = useState({
    title: "",
    description: "",
    imageUrl: "",
    videoUrl: ""
  });

  function onInputChange(evt) {
    const { id, value } = evt.target;
    setCampaign((prevState) => ({ ...prevState, [id]: value }));
  }

  function btnSaveClick() {
    setMessage("Salvando campanha... Aguarde!");
    addCampaign(campaign)
      .then(() => getLastCampaignId())
      .then(id => setMessage(`Campanha foi salva com o ID: ${id}. Em alguns minutos ela estará pronta para receber doações! Use esse link para divulgá-la: http://localhost:3000/donate/${id}`))
      .catch((err) => {
        console.error(err);
        setMessage(err.message);
      });
  }

  return (
    <>
      <div className="container">
        <h1 className="display-5 fw-bold text-body-emphasis lh-1 mb-3">
          Donate Crypto
        </h1>
        <p>Preencha os campos para incluir sua campanha na plataforma.</p>
        <p>Ao término do cadastro, você receberá o link para divulgá-la e receber as doações.</p>
        <hr className="mb-4" />
        <div className="col-6">
          <div className="form-floating mb-3">
            <input type="text" id="title" className="form-control" value={campaign.title || ""} onChange={onInputChange} />
            <label htmlFor="title">Título:</label>
          </div>
          <div className="form-floating mb-3">
            <textarea id="description" className="form-control" value={campaign.description || ""} onChange={onInputChange} />
            <label htmlFor="description">Descrição:</label>
          </div>
          <div className="form-floating mb-3">
            <input type="text" id="imageUrl" className="form-control" value={campaign.imageUrl || ""} onChange={onInputChange} />
            <label htmlFor="imageUrl">URL da Imagem:</label>
          </div>
          <div className="form-floating mb-3">
            <input type="text" id="videoUrl" className="form-control" value={campaign.videoUrl || ""} onChange={onInputChange} />
            <label htmlFor="videoUrl">URL do Vídeo:</label>
          </div>
          <div className="col-6 mb-3">
            <button type="button" className="btn btn-primary col-12 p-3" onClick={btnSaveClick}>
              Salvar
            </button>
          </div>
          {
            message
            ? <div className="alert alert-success p-3 col-12" role="alert">{message}</div>
            : <></>
          } 
        </div>
      </div>
    </>
  );
}
