const getPredictAge=async(name:string)=>{
  const res=await fetch(`https://api.agify.io?name=${name}`)
  return res.json();
};


const getPredictGender=async(name:string)=>{
  const res=await fetch(`https://api.genderize.io?name=${name}`)
  return res.json();
};

const getPredictCountry=async(name:string)=>{
  const res=await fetch(`https://api.nationalize.io?name=${name}`)
  return res.json();
};









export default async function Page({ params }: { params: { name: string } }) {
  const [age, gender, country] = await Promise.all([
    getPredictAge(params.name),
    getPredictGender(params.name),
    getPredictCountry(params.name),
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="mx-auto h-20 w-20 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center shadow-xl mb-6">
            <svg className="h-10 w-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            Predictions for{" "}
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {params.name}
            </span>
          </h1>
        </div>

        {/* Predictions Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Age Prediction Card */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            <div className="text-center">
              <div className="mx-auto h-16 w-16 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full flex items-center justify-center shadow-lg mb-6">
                <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Predicted Age</h3>
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-500 to-blue-700 bg-clip-text text-transparent mb-2">
                {age?.age || "N/A"}
              </div>
              <p className="text-gray-600 text-sm">years old</p>
              {age?.count && (
                <div className="mt-4 text-xs text-gray-500">
                  Based on {age.count.toLocaleString()} data points
                </div>
              )}
            </div>
          </div>

          {/* Gender Prediction Card */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            <div className="text-center">
              <div className={`mx-auto h-16 w-16 rounded-full flex items-center justify-center shadow-lg mb-6 ${
                gender?.gender === 'male' 
                  ? 'bg-gradient-to-r from-cyan-400 to-cyan-600' 
                  : 'bg-gradient-to-r from-pink-400 to-pink-600'
              }`}>
                <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {gender?.gender === 'male' ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  )}
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Predicted Gender</h3>
              <div className={`text-4xl font-bold mb-2 bg-clip-text text-transparent ${
                gender?.gender === 'male' 
                  ? 'bg-gradient-to-r from-cyan-500 to-cyan-700' 
                  : 'bg-gradient-to-r from-pink-500 to-pink-700'
              }`}>
                {gender?.gender ? gender.gender.charAt(0).toUpperCase() + gender.gender.slice(1) : "N/A"}
              </div>
              {gender?.probability && (
                <div className="mb-2">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        gender.gender === 'male' ? 'bg-cyan-500' : 'bg-pink-500'
                      }`}
                      style={{width: `${gender.probability * 100}%`}}
                    ></div>
                  </div>
                  <p className="text-gray-600 text-sm mt-1">
                    {Math.round(gender.probability * 100)}% confidence
                  </p>
                </div>
              )}
              {gender?.count && (
                <div className="mt-4 text-xs text-gray-500">
                  Based on {gender.count.toLocaleString()} data points
                </div>
              )}
            </div>
          </div>

          {/* Country Prediction Card */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            <div className="text-center">
              <div className="mx-auto h-16 w-16 bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-lg mb-6">
                <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Most Likely Country</h3>
              <div className="text-4xl font-bold bg-gradient-to-r from-green-500 to-green-700 bg-clip-text text-transparent mb-2">
                {country?.country?.[0]?.country_id || "N/A"}
              </div>
              {country?.country?.[0]?.probability && (
                <div className="mb-2">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full"
                      style={{width: `${country.country[0].probability * 100}%`}}
                    ></div>
                  </div>
                  <p className="text-gray-600 text-sm mt-1">
                    {Math.round(country.country[0].probability * 100)}% probability
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Additional Countries Section */}
        {country?.country && country.country.length > 1 && (
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Other Possible Countries</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {country.country.slice(1, 5).map((c: any, index: number) => (
                <div key={index} className="text-center p-4 bg-gray-50 rounded-xl border border-gray-200">
                  <div className="text-xl font-bold text-gray-900">{c.country_id}</div>
                  <div className="text-sm text-gray-600">{Math.round(c.probability * 100)}%</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Back Button */}
        <div className="text-center">
          <a 
            href="/"
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-semibold py-3 px-8 rounded-xl transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl focus:ring-4 focus:ring-purple-200"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Try Another Name</span>
          </a>
        </div>

        {/* Disclaimer */}
        <div className="text-center mt-8">
          
        </div>
      </div>
    </div>
  );
}
