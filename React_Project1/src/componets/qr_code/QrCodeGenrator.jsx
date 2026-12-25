import React, { useState } from 'react'
import QRCode from "react-qr-code";

const QrCodeGenrator = () => {
    const [qrCode, setQrCode] = useState('');
    const [input, setInput] = useState('');

    const handleClick = () =>{
        setQrCode(input);
    } 

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
        <h1 className="mb-6 text-center text-3xl font-bold text-slate-900">
          QR code Generator
        </h1>

        <div className="flex flex-col gap-3 sm:flex-row">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          type="text"
          name="qr-code"
          placeholder="Enter your value here"
          className="min-w-0 flex-1 rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
        />
          <button
            onClick={handleClick}
            className="rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Generate QR code
          </button>
        </div>

        {qrCode ? (
          <div className="mt-8 flex justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="max-w-full [&>svg]:h-auto [&>svg]:max-w-full">
              <QRCode id="qr-code-value" value={qrCode} bgColor="blue" size={400} />
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}

export default QrCodeGenrator
