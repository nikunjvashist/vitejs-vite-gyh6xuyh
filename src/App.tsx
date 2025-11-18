import { useState } from 'react';

export default function App() {
  const [step, setStep] = useState(1);
  const [openLetter, setOpenLetter] = useState(false);
  const [flipped, setFlipped] = useState([false, false, false, false]);

  const cardBg =
    'https://cdn.vectorstock.com/i/750p/64/38/pink-greeting-card-template-vector-13256438.avif';

  return (
    <div className="min-h-screen bg-pink-100 flex justify-center p-6">
      <div className="w-full max-w-md">
        {/* STEP 1 */}
        {step === 1 && (
          <div
            className="bg-white shadow-xl rounded-xl p-6 text-center bg-cover bg-center"
            style={{ backgroundImage: `url(${cardBg})` }}
          >
            <h1 className="text-3xl font-bold mb-4" style={{ color: 'black' }}>
              Hyee My Princess! 💖
            </h1>

            <p className="font-medium" style={{ color: 'black' }}>
              Today is your day, my dululu… so here is something straight from
              my heart 💞
            </p>

            <button
              onClick={() => setStep(2)}
              className="mt-6 bg-pink-600 text-white px-6 py-2 rounded-lg shadow"
            >
              Open My Heart ❤️
            </button>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div
            className="bg-white shadow-xl rounded-xl p-6 text-center bg-cover bg-center"
            style={{ backgroundImage: `url(${cardBg})` }}
          >
            <h2 className="text-2xl font-bold mb-4" style={{ color: 'black' }}>
              A Letter For You 💌
            </h2>

            {!openLetter && (
              <button
                onClick={() => setOpenLetter(true)}
                className="bg-pink-600 text-white px-6 py-2 rounded-lg shadow"
              >
                Open Envelope ✨
              </button>
            )}

            {openLetter && (
              <div className="mt-4 bg-white bg-opacity-80 rounded-lg p-4 shadow text-left">
                <p style={{ color: 'black' }}>
                  My dululu… 💗 You are the softest part of my life. You make my
                  world warm, beautiful and alive. Every moment with you is my
                  favorite moment.
                </p>

                <p className="mt-4 font-semibold" style={{ color: 'black' }}>
                  — Tumhara Nikunj ❤️
                </p>

                <button
                  onClick={() => setStep(3)}
                  className="mt-6 bg-pink-600 text-white px-6 py-2 rounded-lg shadow"
                >
                  Continue ➜
                </button>
              </div>
            )}
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div
            className="bg-white shadow-xl rounded-xl p-6 bg-cover bg-center"
            style={{ backgroundImage: `url(${cardBg})` }}
          >
            <h2
              className="text-2xl font-bold text-center mb-6"
              style={{ color: 'black' }}
            >
              Songs for You 🎶💗
            </h2>

            {/* Card 1 */}
            <div className="bg-white bg-opacity-80 rounded-lg p-4 shadow mb-4">
              <h3 className="font-bold text-lg" style={{ color: 'black' }}>
                Tera Hi Rahu 💞
              </h3>
              <p
                className="text-sm mt-2 leading-relaxed"
                style={{ color: 'black' }}
              >
                Main tera hi rahun
                <br />
                Tu meri hi rahe
                <br />
                Na ho ye faasle… oh meri jaana!
                <br />
                <br />
                Kahin bhi tu rahe
                <br />
                Kahin bhi main rahun
                <br />
                Na toote ye hosle… saath nibhana
                <br />
                <br />
                Siyahi se waqt ki
                <br />
                Dilon ke vark par
                <br />
                Likhte jayenge… apni daastan
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white bg-opacity-80 rounded-lg p-4 shadow mb-4">
              <h3 className="font-bold text-lg" style={{ color: 'black' }}>
                Aashique Tera 💗
              </h3>
              <p
                className="text-sm mt-2 leading-relaxed"
                style={{ color: 'black' }}
              >
                Tu chala jayega ghar, sang hai yeh ghadi bhar…
                <br />
                Manzile teri nahi, tera bas yeh safar…
                <br />
                <br />
                Sarhadon ko na hoga gawara ke mile dil se dil koi awara…
                <br />
                <br />
                Kiye jaa tu kiye jaa… abhi kuch aur sitam…
              </p>
            </div>

            <button
              onClick={() => setStep(4)}
              className="w-full bg-pink-600 text-white py-2 rounded-lg shadow"
            >
              Continue ➜
            </button>
          </div>
        )}

        {/* STEP 4 */}
        {step === 4 && (
          <div
            className="bg-white shadow-xl rounded-xl p-6 bg-cover bg-center"
            style={{ backgroundImage: `url(${cardBg})` }}
          >
            <h2
              className="text-2xl font-bold text-center mb-4"
              style={{ color: 'black' }}
            >
              Special Cards for You 💖
            </h2>

            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                onClick={() => {
                  const arr = [...flipped];
                  arr[i] = !arr[i];
                  setFlipped(arr);
                }}
                className="bg-white bg-opacity-80 cursor-pointer rounded-lg p-4 shadow mb-4 text-center"
              >
                {!flipped[i] ? (
                  <p className="font-semibold" style={{ color: 'black' }}>
                    Tap to Flip 💕
                  </p>
                ) : (
                  <p style={{ color: 'black' }}>
                    You are precious to me in ways you can’t imagine 💗
                  </p>
                )}
              </div>
            ))}

            <button
              onClick={() => setStep(5)}
              className="w-full bg-pink-600 text-white py-2 rounded-lg shadow"
            >
              Final Letter ➜
            </button>
          </div>
        )}

        {/* STEP 5 */}
        {step === 5 && (
          <div
            className="bg-white shadow-xl rounded-xl p-6 text-center bg-cover bg-center"
            style={{ backgroundImage: `url(${cardBg})` }}
          >
            <h2 className="text-2xl font-bold mb-4" style={{ color: 'black' }}>
              My Sweetest Dululu 💗
            </h2>

            <div className="bg-white bg-opacity-80 rounded-lg p-4 shadow text-left">
              <p style={{ color: 'black' }}>
                You are my softness, my happiness, my calm space. You make my
                world brighter just by being in it. Every little moment with you
                is a piece of my heart. Thank you for being you, my dululu 💖
              </p>

              <p className="mt-4 font-semibold" style={{ color: 'black' }}>
                Forever yours,
                <br />
                In every little universe 💫
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
