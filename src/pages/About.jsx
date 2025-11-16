import React from "react";
import notreHitoire from "../assets/images/produits/notre_histoire.jpg";
import temoignage1 from "../assets/images/produits/temoignage1.jpg";
import temoignage2 from "../assets/images/produits/temoignage2.jpg";
import temoignage3 from "../assets/images/produits/temoignage3.jpg";
import transformation from "../assets/videos/transformation.mp4";

// Données des étapes du processu
const etapesProcessus = [
  {
    id: 1,
    photo: temoignage1,
    titre: "Étape 1 : Diagnostic initial",
    description: "Avant nettoyage de l'huile Hydrolique contaminée par l'eau",
  },
  {
    id: 2,
    photo: temoignage2,
    titre: "Étape 2 : Traitement en cours",
    description: "Pendant le processus de filtration et purification",
    details: "Nettoyage de l'huile Hydralique contaminée par l'eau",
  },
  {
    id: 3,
    photo: temoignage3,
    titre: "Étape 3 : Résultat final",
    description: "Après nettoyage - huile restaurée et prête à l'emploi",
    details:
      "Resultat final de nettoyage de l'huile Hydralique contaminée par l'eau",
  },
];

const About = () => {
  return (
    <div className="pt-16 min-h-screen">
      <div className="bg-gradient-to-r from-blue-800 to-blue-600 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold">À propos de nous</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row items-center mb-12">
          <div className="md:w-1/2 mb-8 md:mb-0">
            <div className="max-w-lg mx-auto">
              <img
                src={notreHitoire}
                alt="Notre entreprise"
                className="rounded-xl shadow-xl w-full h-auto object-cover max-h-[500px]"
              />
            </div>
          </div>
          <div className="md:w-1/2 md:pl-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Notre histoire
            </h2>
            <p className="text-gray-600 mb-4">
              Fondée en 2019, ECOFIL_MALI est née de la passion de son fondateur{" "}
              <strong>Mr Rastislav Ivanic </strong>
              pour lutter contre la dégradation environnementale et
              d'accompagner des entreprise locales. Tout en apporatnt une
              innovation de la filtration exiqtant de plus de 30 ans sur le
              territoire Européen .
            </p>
            <p className="text-gray-600 mb-4">
              Au fil des années, nous avons développé une expertise reconnue
              dans le domaine des filtrations de l'huile Hydrolique, devenant un
              partenaire de choix pour de nombreux professionnels et
              particuliers exigeants.
            </p>
            <p className="text-gray-600">
              Aujourd'hui, notre équipe de techniciens qualifiés continue
              d'innover pour vous proposer les solutions les plus performantes
              et adaptées à vos besoins.
            </p>
          </div>
        </div>

        <div className="bg-gray-100 p-8 rounded-lg mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            Notre mission
          </h2>
          <p className="text-gray-600 text-center max-w-3xl mx-auto">
            Fournir à nos clients des produits de haute qualité, un service
            exceptionnel et des conseils experts pour assurer la longévité et
            les performances optimales de leurs véhicules.
          </p>
        </div>

        {/* Section Processus de filtration */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">
            Notre Processus de Filtration
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Découvrez notre méthode éprouvée en 3 étapes pour transformer
            l'huile contaminée en produit de qualité
          </p>

          {/* Vidéo à gauche + description à droite */}
          <div className="flex flex-col lg:flex-row items-stretch mb-16 bg-white rounded-lg shadow-lg overflow-hidden min-h-[80vh]">
            {/* Vidéo en pleine hauteur */}
            <div className="lg:w-1/2 h-full">
              <div className="bg-black h-full flex items-center justify-center p-4">
                <div className="w-full h-full max-h-[70vh] flex items-center justify-center">
                  <video
                    className="w-full h-full max-h-[70vh] object-contain rounded-lg shadow-xl"
                    controls
                    poster={temoignage1}
                    preload="metadata"
                  >
                    <source src={transformation} type="video/mp4" />
                    Votre navigateur ne supporte pas la lecture de vidéos.
                  </video>
                </div>
              </div>
            </div>

            {/* Description à droite */}
            <div className="lg:w-1/2 p-8 flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Démonstration Complète de Notre Technologie
              </h3>
              <p className="text-gray-600 mb-4">
                Regardez notre vidéo de démonstration pour comprendre comment
                nous transformons l'huile hydraulique contaminée en un produit
                de qualité supérieure, prêt à être réutilisé.
              </p>
              <p className="text-gray-600 mb-4">
                Notre technologie de filtration avancée permet d'éliminer
                efficacement l'eau, les particules solides et autres
                contaminants tout en préservant les propriétés essentielles de
                l'huile.
              </p>
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <p className="text-blue-800 font-semibold">
                  💡 Économique et écologique : Réduisez vos coûts et votre
                  impact environnemental
                </p>
              </div>
            </div>
          </div>

          {/* Étapes du processus - Photo à gauche, description à droite */}
          {etapesProcessus.map((etape) => (
            <div
              key={etape.id}
              className="flex flex-col lg:flex-row items-center mb-12 bg-white rounded-lg shadow-md overflow-hidden"
            >
              {/* Photo à gauche */}
              <div className="lg:w-1/2">
                <div className="max-w-lg mx-auto p-4">
                  <img
                    src={etape.photo}
                    alt={etape.titre}
                    className="w-full h-64 object-cover rounded-lg shadow-md"
                  />
                </div>
              </div>

              {/* Description à droite */}
              <div className="lg:w-1/2 p-8">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-blue-700 text-white rounded-full flex items-center justify-center font-bold text-lg mr-4">
                    {etape.id}
                  </div>
                  <h3 className="text-xl font-bold text-blue-700">
                    {etape.titre}
                  </h3>
                </div>

                <p className="text-gray-800 text-lg font-semibold mb-3">
                  {etape.description}
                </p>

                <p className="text-gray-600 mb-4">{etape.details}</p>

                <div className="border-t pt-4">
                  <p className="text-sm text-gray-500">
                    {etape.id === 1 &&
                      "🔍 Analyse approfondie des contaminants"}
                    {etape.id === 2 && "⚙️ Processus de filtration continu"}
                    {etape.id === 3 && "✅ Test de qualité rigoureux"}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Section Avantages */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-blue-700 mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-12 w-12 mx-auto"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Innovation</h3>
            <p className="text-gray-600">
              Nous suivons les dernières avancées technologiques pour vous
              proposer des produits toujours plus performants.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-blue-700 mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-12 w-12 mx-auto"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Qualité</h3>
            <p className="text-gray-600">
              Tous nos produits sont rigoureusement testés et répondent aux
              normes de qualité les plus strictes.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-blue-700 mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-12 w-12 mx-auto"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">
              Service client
            </h3>
            <p className="text-gray-600">
              Notre équipe dédiée est à votre écoute pour répondre à toutes vos
              questions et vous accompagner.
            </p>
          </div>
        </div>

        {/* Section Engagement */}
        <div className="bg-blue-700 text-white p-8 rounded-lg">
          <h2 className="text-3xl font-bold mb-6 text-center">
            Notre engagement
          </h2>
          <p className="text-center max-w-3xl mx-auto">
            Chez ECOFIL_MALI, nous nous engageons à fournir des produits de la
            plus haute qualité, un service client exceptionnel et des conseils
            techniques experts pour garantir la satisfaction totale de nos
            clients et la performance optimale de leurs véhicules.
          </p>
        </div>

        {/* Section Résultats */}
        <div className="mt-12 bg-green-50 p-8 rounded-lg border border-green-200">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
            Résultats Garantis
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="text-center">
              <div className="text-green-600 text-3xl font-bold mb-2">99%</div>
              <p className="text-gray-600">D'élimination des contaminants</p>
            </div>
            <div className="text-center">
              <div className="text-green-600 text-3xl font-bold mb-2">70%</div>
              <p className="text-gray-600">
                D'économie sur les coûts d'huile neuve
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
