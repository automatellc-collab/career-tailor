"""Local landing-page data: Paulding County and the towns west and north of it.

Data only; tools/build_local.py renders these into English and Spanish pages.
Follow tools/local_data/BRIEF.md for what may and may not be stated.
"""

CITIES = [
    # ------------------------------------------------------------------ Dallas
    {
        "slug": "dallas",
        "name": "Dallas",
        "county": "Paulding",
        "nearby": ["hiram", "rockmart", "villa-rica"],
        "services": ["driveways", "patios", "concrete-slabs", "sidewalks-walkways", "retaining-walls-fire-pits"],
        "en": {
            "title": "Concrete Contractor in Dallas, GA | R&A Concrete",
            "description": "R&A Concrete is based in Dallas, the Paulding County seat. Driveways, patios, slabs, walks and walls built for sloped lots and red clay soil.",
            "h1": "Concrete contractor based in Dallas, GA",
            "lede": "Dallas is home base for R&A Concrete. A job in town is a short drive for our crew, whether it is a driveway, a patio, a slab or a wall.",
            "sections": [
                {
                    "h2": "Home base in the Paulding County seat",
                    "paras": [
                        "R&A is based in Dallas, the seat of Paulding County. We know the roads in and out of town, from US 278 to GA 61 and GA 120, and we know what the ground does here. Being close means we can walk a site, talk the job through and keep the schedule without a long haul.",
                        "Around Dallas you find a little of everything: older homes near downtown, newer subdivisions spread along the county roads, and wooded acreage farther out. Each asks something different of the concrete, from a short walk to a long driveway climbing up from the road.",
                        "If you would rather show us than describe it, text a few photos of the area with rough measurements. That is often enough to start the conversation before we come out to look at the site.",
                    ],
                },
                {
                    "h2": "Rolling land, red clay and runoff",
                    "paras": [
                        "Much of the land around Dallas rolls. Driveways climb from the street to the garage, backyards fall away from the house, and every hard rain looks for the low spot. So we settle the grade before we set forms. A driveway that pitches water toward the garage door, or a patio that holds a puddle against the foundation, is a problem no finish can fix.",
                        "The red clay under most Paulding lots holds water and moves as it wets and dries. We dig down to firm soil, build a compacted gravel base, and cut control joints so the slab cracks where we plan, not where it wants to. On wooded lots we also check for roots near walks and driveways before the pour.",
                    ],
                },
                {
                    "h2": "City of Dallas or Paulding County?",
                    "paras": [
                        "If your property is inside the Dallas city limits, the City of Dallas is generally the office to ask about permits. Outside the city, unincorporated Paulding County handles it. Plenty of homes with a Dallas mailing address are actually in the county, so it is worth confirming which one applies before work starts.",
                        "A new driveway that connects to a state route such as US 278 or GA 61 also involves GDOT for that connection. We are glad to talk through what we see on site, but the property owner should confirm the requirements with the right office.",
                    ],
                },
            ],
            "service_notes": {
                "driveways": "Dallas lots often sit above or below the road, so driveways here are planned around slope, pitch and where the runoff goes.",
                "patios": "Many Dallas backyards fall away from the house, and a patio set at the right height turns that slope into usable space.",
                "concrete-slabs": "Garages, sheds and workshops on Paulding acreage need slabs built on a compacted base that clay cannot shift.",
                "sidewalks-walkways": "Front walks and side paths on older Dallas lots tend to heave near trees, and a rebuilt walk can be routed and jointed to suit.",
                "retaining-walls-fire-pits": "Where a Dallas yard drops off, a retaining wall can hold the slope and make room for a sitting wall and fire pit.",
            },
            "faqs": [
                {
                    "q": "Is R&A Concrete actually local to Dallas?",
                    "a": "Yes. R&A is based in Dallas, GA. We are a service-area business, so the crew comes to your property; there is no showroom to visit. Call, text photos or use the form to get an estimate started.",
                },
                {
                    "q": "Who handles concrete permits for a Dallas address?",
                    "a": "Inside the city limits, start with the City of Dallas. Outside them, unincorporated Paulding County is generally the office to ask. Many Dallas mailing addresses are in the county, so check which applies. A driveway onto a state route also involves GDOT.",
                },
                {
                    "q": "My lot slopes toward the house. Can new concrete help?",
                    "a": "Often, yes. Grade and drainage get planned before any forms go in, so new concrete can be pitched to move water away from the foundation. Send photos of the area and tell us where the water goes after a storm.",
                },
            ],
        },
        "es": {
            "title": "Contratista de concreto en Dallas, GA | R&A Concrete",
            "description": "R&A Concrete tiene su base en Dallas, sede del condado de Paulding. Entradas de autos, patios, losas y muros para terrenos con pendiente y arcilla roja.",
            "h1": "Contratista de concreto con base en Dallas, GA",
            "lede": "Dallas es la base de R&A Concrete. Un trabajo en la ciudad queda a pocos minutos para nuestra cuadrilla, ya sea una entrada de autos, un patio, una losa o un muro.",
            "sections": [
                {
                    "h2": "Nuestra base en la sede del condado de Paulding",
                    "paras": [
                        "R&A tiene su base en Dallas, la sede del condado de Paulding. Conocemos los caminos de entrada y salida, desde la US 278 hasta la GA 61 y la GA 120, y sabemos cómo se comporta el terreno aquí. Estar cerca nos permite visitar el sitio, revisar el trabajo con usted y cumplir el calendario sin largos traslados.",
                        "Alrededor de Dallas hay de todo: casas antiguas cerca del centro, fraccionamientos nuevos a lo largo de los caminos del condado y terrenos arbolados más lejos. Cada uno pide algo distinto del concreto, desde un camino corto hasta una entrada de autos larga que sube desde la calle.",
                        "Si prefiere mostrarnos en lugar de describirlo, envíe por mensaje unas fotos del área con medidas aproximadas. Muchas veces eso basta para empezar la conversación antes de ir a ver el terreno.",
                    ],
                },
                {
                    "h2": "Lomas, arcilla roja y escurrimiento",
                    "paras": [
                        "Gran parte del terreno alrededor de Dallas es ondulado. Las entradas de autos suben de la calle al garaje, los patios traseros bajan desde la casa y cada aguacero busca el punto más bajo. Por eso definimos los niveles antes de poner la cimbra. Una entrada que manda el agua hacia la puerta del garaje, o un patio que encharca junto a los cimientos, es un problema que ningún acabado corrige.",
                        "La arcilla roja de la mayoría de los terrenos de Paulding retiene agua y se mueve al mojarse y secarse. Excavamos hasta suelo firme, construimos una base de grava compactada y cortamos juntas de control para que la losa se agriete donde lo planeamos. En terrenos con árboles también revisamos las raíces cerca de banquetas y entradas antes del colado.",
                    ],
                },
                {
                    "h2": "¿Ciudad de Dallas o condado de Paulding?",
                    "paras": [
                        "Si su propiedad está dentro de los límites de la ciudad de Dallas, por lo general la oficina indicada para preguntar por permisos es la de la ciudad. Fuera de esos límites, le corresponde al condado de Paulding. Muchas casas con dirección postal de Dallas en realidad están en el condado, así que conviene confirmarlo antes de empezar.",
                        "Una entrada de autos nueva que conecta con una carretera estatal, como la US 278 o la GA 61, también involucra al GDOT para esa conexión. Con gusto comentamos lo que vemos en el sitio, pero el propietario debe confirmar los requisitos con la oficina correspondiente.",
                    ],
                },
            ],
            "service_notes": {
                "driveways": "Muchos terrenos de Dallas quedan por encima o por debajo de la calle, así que las entradas de autos se planean según la pendiente y el desagüe.",
                "patios": "Muchos patios traseros en Dallas bajan desde la casa, y un patio a la altura correcta convierte esa pendiente en espacio útil.",
                "concrete-slabs": "Garajes, bodegas y talleres en terrenos amplios de Paulding necesitan una losa sobre base compactada que la arcilla no pueda mover.",
                "sidewalks-walkways": "Las banquetas y caminos de los terrenos antiguos de Dallas suelen levantarse cerca de los árboles; uno nuevo puede trazarse y juntearse a la medida.",
                "retaining-walls-fire-pits": "Donde el jardín baja de golpe, un muro de contención sostiene la pendiente y deja lugar para un muro para sentarse y una fogata.",
            },
            "faqs": [
                {
                    "q": "¿R&A Concrete realmente es de Dallas?",
                    "a": "Sí. R&A tiene su base en Dallas, GA. Trabajamos en el sitio del cliente, así que la cuadrilla va a su propiedad; no hay sala de exhibición. Llame, envíe fotos por mensaje o use el formulario para iniciar su estimado.",
                },
                {
                    "q": "¿Quién otorga los permisos de concreto para una dirección en Dallas?",
                    "a": "Dentro de los límites de la ciudad, empiece con la ciudad de Dallas. Fuera de ellos, por lo general le corresponde al condado de Paulding. Muchas direcciones postales de Dallas están en el condado, así que verifíquelo. Una entrada a una carretera estatal también involucra al GDOT.",
                },
                {
                    "q": "Mi terreno tiene pendiente hacia la casa. ¿Ayuda el concreto nuevo?",
                    "a": "Muchas veces, sí. Los niveles y el desagüe se planean antes de poner la cimbra, para que el concreto nuevo aleje el agua de los cimientos. Envíenos fotos del área y cuéntenos hacia dónde corre el agua después de una tormenta.",
                },
            ],
        },
    },
    # ------------------------------------------------------------------- Hiram
    {
        "slug": "hiram",
        "name": "Hiram",
        "county": "Paulding",
        "nearby": ["dallas", "powder-springs", "douglasville"],
        "services": ["driveways", "patios", "sidewalks-walkways", "stamped-colored-concrete"],
        "en": {
            "title": "Concrete Driveways & Patios in Hiram, GA | R&A Concrete",
            "description": "Driveway widening, patio extensions and walks for Hiram homes, from R&A Concrete next door in Dallas. New concrete tied cleanly into what is already there.",
            "h1": "Hiram, GA concrete driveways, patios and walks",
            "lede": "Hiram is next door to our Dallas base in Paulding County, a few minutes down US 278. R&A builds driveways, patios, walks and slabs for Hiram homes and businesses.",
            "sections": [
                {
                    "h2": "Right next door to R&A",
                    "paras": [
                        "Outside Dallas itself, Hiram is the closest town to R&A. The two share a county and a highway, and the run along US 278 is short. For you that means a crew already familiar with the area, the traffic and the clay under it.",
                        "Along the 278 corridor Hiram is busy with shopping centers and steady traffic. Step off it and you are into neighborhoods of single-family homes, many built as Paulding grew into a commuter county, with two-car garages, front walks and backyards that are ready for more than grass.",
                        "Lots in these neighborhoods tend to be modest, so every foot of concrete has to earn its place. We size a patio for the furniture you actually own and keep walks wide enough to roll a mower or a trash can without stepping onto the grass.",
                    ],
                },
                {
                    "h2": "Adding to what the builder left",
                    "paras": [
                        "A lot of concrete work in Hiram subdivisions is about building onto what came with the house. Widening a driveway so a third car or a small trailer fits. Turning a back stoop into a patio big enough for a table and a grill. Running a walk from the driveway around to the backyard gate so nobody wears a path across the lawn.",
                        "Each of those ties into existing concrete, so matching grade and setting a clean joint between old and new matters. We plan where the new slab meets the old one, which way the water will go, and how the fresh finish will sit next to concrete that has already weathered. Where an exact color match is not realistic, a stamped or colored border can make the difference look intentional.",
                    ],
                },
                {
                    "h2": "Permits: City of Hiram or the county",
                    "paras": [
                        "Hiram is its own city, so properties inside the city limits generally go through the City of Hiram for permits. Homes just outside the limits, even with a Hiram address, are often in unincorporated Paulding County instead. Check which one covers your lot before the work is scheduled, and ask your HOA too if your neighborhood has one.",
                        "Commercial properties with a driveway onto US 278 or GA 92 also involve GDOT for that connection to the state route, along with whatever the local office requires.",
                    ],
                },
            ],
            "service_notes": {
                "driveways": "Hiram driveways are often builder-width, and an extension or widening is one of the most common upgrades on these lots.",
                "patios": "A small back stoop in a Hiram subdivision can become a full patio, set at the right height to drain away from the house.",
                "sidewalks-walkways": "A side walk from the driveway to the backyard gate saves the lawn and gives trash cans and mowers a clean path.",
                "stamped-colored-concrete": "A stamped or colored border helps new concrete sit well next to older builder concrete when the color will not match exactly.",
            },
            "faqs": [
                {
                    "q": "Can you widen my existing driveway in Hiram?",
                    "a": "Driveway extensions are part of what we do. We look at the existing slab, the grade and the drainage, then plan how the new section joins the old one. Send photos of the driveway and the area you want to add.",
                },
                {
                    "q": "Do I get a permit from Hiram or Paulding County?",
                    "a": "If you are inside Hiram city limits, the city is generally the place to ask. If not, it is usually unincorporated Paulding County, even with a Hiram mailing address. HOA approval is a separate step in many neighborhoods.",
                },
                {
                    "q": "How far is R&A from Hiram?",
                    "a": "Close. R&A is based in Dallas, next door in Paulding County, a short drive along US 278.",
                },
            ],
        },
        "es": {
            "title": "Entradas de autos y patios en Hiram, GA | R&A Concrete",
            "description": "Ampliación de entradas de autos, patios y caminos para casas en Hiram, de R&A Concrete, vecinos en Dallas. Concreto nuevo bien unido al existente.",
            "h1": "Entradas de autos, patios y caminos de concreto en Hiram, GA",
            "lede": "Hiram está junto a nuestra base en Dallas, en el condado de Paulding, a pocos minutos por la US 278. R&A construye entradas de autos, patios, caminos y losas para casas y negocios de Hiram.",
            "sections": [
                {
                    "h2": "Justo al lado de R&A",
                    "paras": [
                        "Fuera de Dallas, Hiram es la ciudad más cercana a R&A. Comparten condado y carretera, y el trayecto por la US 278 es corto. Para usted, eso significa una cuadrilla que ya conoce la zona, el tráfico y la arcilla del subsuelo.",
                        "A lo largo de la 278, Hiram tiene centros comerciales y mucho tránsito. Al salir de esa vía se encuentran fraccionamientos de casas unifamiliares, muchas construidas cuando Paulding creció como condado de gente que viaja a trabajar, con garaje para dos autos, camino de entrada y un patio trasero listo para algo más que pasto.",
                        "Los terrenos de estos fraccionamientos suelen ser modestos, así que cada metro de concreto debe tener su razón. Medimos el patio según los muebles que usted realmente tiene y dejamos los caminos lo bastante anchos para pasar la podadora o el bote de basura sin pisar el pasto.",
                    ],
                },
                {
                    "h2": "Ampliar lo que dejó el constructor",
                    "paras": [
                        "Gran parte del trabajo en los fraccionamientos de Hiram consiste en agregar a lo que ya traía la casa. Ampliar la entrada de autos para que quepa un tercer auto o un remolque pequeño. Convertir el escalón trasero en un patio con espacio para una mesa y un asador. Hacer un camino desde la entrada hasta la puerta del jardín para no gastar el pasto.",
                        "Cada uno de esos trabajos se une a concreto existente, así que importa igualar el nivel y dejar una junta limpia entre lo nuevo y lo viejo. Planeamos dónde se encuentran las dos losas, hacia dónde correrá el agua y cómo se verá el acabado nuevo junto a un concreto ya desgastado. Cuando no es posible igualar el color, un borde de concreto estampado o de color hace que la diferencia luzca intencional.",
                    ],
                },
                {
                    "h2": "Permisos: ciudad de Hiram o el condado",
                    "paras": [
                        "Hiram es una ciudad propia, así que las propiedades dentro de sus límites por lo general tramitan los permisos con la ciudad. Las casas justo afuera, aunque tengan dirección de Hiram, muchas veces están en el condado de Paulding. Verifique cuál le corresponde antes de programar el trabajo y consulte también a su asociación de propietarios, si la hay.",
                        "Los negocios con acceso a la US 278 o a la GA 92 también involucran al GDOT para la conexión con la carretera estatal, además de lo que pida la oficina local.",
                    ],
                },
            ],
            "service_notes": {
                "driveways": "Las entradas de autos en Hiram suelen tener el ancho mínimo del constructor, y ampliarlas es una de las mejoras más comunes.",
                "patios": "Un escalón trasero pequeño puede convertirse en un patio completo, a la altura correcta para alejar el agua de la casa.",
                "sidewalks-walkways": "Un camino lateral de la entrada a la puerta del jardín protege el pasto y deja paso limpio para botes de basura y podadoras.",
                "stamped-colored-concrete": "Un borde de concreto estampado o de color ayuda a que el concreto nuevo luzca bien junto al viejo cuando el color no coincide.",
            },
            "faqs": [
                {
                    "q": "¿Pueden ampliar mi entrada de autos en Hiram?",
                    "a": "Las ampliaciones de entradas de autos son parte de nuestro trabajo. Revisamos la losa existente, los niveles y el desagüe, y planeamos cómo se une la sección nueva. Envíenos fotos de la entrada y del área que quiere agregar.",
                },
                {
                    "q": "¿El permiso lo da Hiram o el condado de Paulding?",
                    "a": "Si está dentro de los límites de Hiram, por lo general se consulta con la ciudad. Si no, suele ser el condado de Paulding, aunque la dirección postal diga Hiram. En muchos fraccionamientos la aprobación de la asociación es un paso aparte.",
                },
                {
                    "q": "¿Qué tan lejos está R&A de Hiram?",
                    "a": "Muy cerca. R&A tiene su base en Dallas, en el mismo condado de Paulding, a un trayecto corto por la US 278.",
                },
            ],
        },
    },
    # -------------------------------------------------------------- Villa Rica
    {
        "slug": "villa-rica",
        "name": "Villa Rica",
        "county": "Carroll",
        "nearby": ["douglasville", "hiram", "dallas"],
        "services": ["driveways", "patios", "sidewalks-walkways", "concrete-slabs"],
        "en": {
            "title": "Villa Rica, GA Concrete Work | R&A Concrete",
            "description": "Concrete driveways, patios, walks and slabs in Villa Rica, across both the Carroll and Douglas County sides of town. R&A Concrete, down GA 61 from Dallas.",
            "h1": "Concrete work in Villa Rica, GA",
            "lede": "Villa Rica sits along I-20 west of Atlanta, mostly in Carroll County with part of the city in Douglas County. R&A comes down GA 61 from Dallas for driveways, patios, walks and slabs.",
            "sections": [
                {
                    "h2": "One town, two counties",
                    "paras": [
                        "Villa Rica is unusual: the city limits cross a county line. Most of the city is in Carroll County, and part of it reaches into Douglas County. That matters more than it sounds, because the office that handles your permit may be the City of Villa Rica, unincorporated Carroll County or unincorporated Douglas County, depending on where your lot sits.",
                        "If you believe you are inside the city, ask the city first. If not, check with the county your parcel is in. We are happy to explain what the job involves, but the owner should confirm the requirement before any forms go in.",
                    ],
                },
                {
                    "h2": "Older streets and newer neighborhoods",
                    "paras": [
                        "Near downtown, Villa Rica has older homes on established lots, where a cracked front walk or a narrow, worn driveway is usually the first project on the list. Around the edges of town and out toward I-20, newer neighborhoods bring a different list: patios off the back door, extra parking pads and walks that connect the driveway to a side gate.",
                        "Replacing concrete on an older lot means working around mature trees and the grade the house has settled into over the years. Roots that lifted the old walk will lift a new one too if the path and base are not rethought. On a newer lot, the question is usually how to tie into the builder’s concrete cleanly and keep water moving away from the house.",
                    ],
                },
                {
                    "h2": "A straight run from Dallas",
                    "paras": [
                        "GA 61 runs between Dallas and Villa Rica, so it is a direct trip for our crew. That helps on pour day, when timing matters. Once the truck arrives, concrete waits for nobody, and Georgia summer heat shortens the window to place and finish it. We schedule pours early in the day when we can, watch for afternoon thunderstorms, and keep the surface curing properly once the finish is done.",
                        "Homes on the Carroll side and the Douglas side sit on the same red clay, so the basics do not change: dig to firm ground, compact a gravel base, set joints at the right spacing and give the slab time to cure before heavy use. A new driveway should not carry vehicles until the concrete has had time to gain strength.",
                    ],
                },
            ],
            "service_notes": {
                "driveways": "Worn, narrow driveways on older Villa Rica lots are common candidates for replacement at a width that fits today’s vehicles.",
                "patios": "Newer Villa Rica homes often come with a small back stoop that has room to grow into a real patio.",
                "sidewalks-walkways": "Front walks near downtown Villa Rica often fight tree roots, so a replacement may need a new route and a better base.",
                "concrete-slabs": "A slab for a shed or detached garage gives Villa Rica homeowners storage on a base that will not shift with the clay.",
            },
            "faqs": [
                {
                    "q": "Is my Villa Rica property in Carroll or Douglas County?",
                    "a": "Most of Villa Rica is in Carroll County, but part of the city is in Douglas County. Your tax bill or the county property records will show which. That also tells you which county office to ask about permits if you are outside the city limits.",
                },
                {
                    "q": "Who issues permits for concrete work in Villa Rica?",
                    "a": "Inside city limits, start with the City of Villa Rica. Outside them, it is generally unincorporated Carroll or Douglas County, depending on the parcel. A driveway connection to a state route involves GDOT as well.",
                },
                {
                    "q": "How do you handle summer heat on a Villa Rica pour?",
                    "a": "We plan the pour for the cooler part of the day when possible, have the crew and tools ready before the truck arrives, and keep the new concrete curing so it does not dry out too fast in the sun.",
                },
            ],
        },
        "es": {
            "title": "Trabajos de concreto en Villa Rica, GA | R&A Concrete",
            "description": "Entradas de autos, patios, caminos y losas de concreto en Villa Rica, en la parte de Carroll y en la de Douglas. R&A Concrete, por la GA 61 desde Dallas.",
            "h1": "Trabajos de concreto en Villa Rica, GA",
            "lede": "Villa Rica está junto a la I-20, al oeste de Atlanta, casi toda en el condado de Carroll y una parte en el condado de Douglas. R&A baja por la GA 61 desde Dallas para hacer entradas de autos, patios, caminos y losas.",
            "sections": [
                {
                    "h2": "Una ciudad, dos condados",
                    "paras": [
                        "Villa Rica tiene algo poco común: sus límites cruzan una línea de condado. La mayor parte está en el condado de Carroll y una parte llega al condado de Douglas. Esto importa más de lo que parece, porque la oficina que tramita su permiso puede ser la ciudad de Villa Rica, el condado de Carroll o el condado de Douglas, según dónde esté su terreno.",
                        "Si cree que está dentro de la ciudad, pregunte primero a la ciudad. Si no, consulte al condado donde está su parcela. Con gusto le explicamos lo que implica el trabajo, pero el propietario debe confirmar el requisito antes de poner la cimbra.",
                    ],
                },
                {
                    "h2": "Calles antiguas y fraccionamientos nuevos",
                    "paras": [
                        "Cerca del centro, Villa Rica tiene casas antiguas en terrenos establecidos, donde una banqueta agrietada o una entrada de autos angosta y desgastada suele ser el primer proyecto. En las orillas de la ciudad y hacia la I-20, los fraccionamientos nuevos traen otra lista: patios junto a la puerta trasera, espacios extra para estacionar y caminos que unen la entrada con la puerta lateral.",
                        "Reemplazar concreto en un terreno antiguo significa trabajar alrededor de árboles grandes y del nivel en que la casa se ha asentado con los años. Las raíces que levantaron la banqueta vieja levantarán la nueva si no se replantean el trazo y la base. En un terreno nuevo, la pregunta suele ser cómo unirse limpiamente al concreto del constructor y mantener el agua lejos de la casa.",
                    ],
                },
                {
                    "h2": "Un trayecto directo desde Dallas",
                    "paras": [
                        "La GA 61 une Dallas con Villa Rica, así que el viaje es directo para nuestra cuadrilla. Eso ayuda el día del colado, cuando el tiempo cuenta. Cuando llega el camión, el concreto no espera, y el calor del verano en Georgia acorta el tiempo para colocarlo y darle acabado. Programamos los colados temprano cuando es posible, vigilamos las tormentas de la tarde y mantenemos el fraguado adecuado después del acabado.",
                        "Las casas del lado de Carroll y del lado de Douglas están sobre la misma arcilla roja, así que lo básico no cambia: excavar hasta suelo firme, compactar una base de grava, cortar las juntas a la distancia correcta y dar tiempo de fraguado antes del uso pesado. Una entrada de autos nueva no debe recibir vehículos hasta que el concreto haya ganado resistencia.",
                    ],
                },
            ],
            "service_notes": {
                "driveways": "Las entradas de autos angostas y gastadas de los terrenos antiguos de Villa Rica se pueden reemplazar con un ancho adecuado para los vehículos de hoy.",
                "patios": "Las casas nuevas de Villa Rica suelen tener un escalón trasero pequeño que puede crecer hasta ser un patio de verdad.",
                "sidewalks-walkways": "Las banquetas cerca del centro de Villa Rica luchan contra las raíces; un reemplazo puede necesitar otro trazo y mejor base.",
                "concrete-slabs": "Una losa para una bodega o un garaje separado da espacio de almacenaje sobre una base que la arcilla no moverá.",
            },
            "faqs": [
                {
                    "q": "¿Mi propiedad en Villa Rica está en el condado de Carroll o de Douglas?",
                    "a": "La mayor parte de Villa Rica está en el condado de Carroll, pero una parte está en Douglas. Su recibo de impuestos o el registro de propiedades del condado lo indica, y eso le dice a qué condado preguntar por permisos si está fuera de la ciudad.",
                },
                {
                    "q": "¿Quién otorga los permisos para trabajos de concreto en Villa Rica?",
                    "a": "Dentro de los límites de la ciudad, empiece con la ciudad de Villa Rica. Fuera de ellos, por lo general le corresponde al condado de Carroll o al de Douglas, según la parcela. Una conexión a una carretera estatal también involucra al GDOT.",
                },
                {
                    "q": "¿Cómo manejan el calor del verano en un colado en Villa Rica?",
                    "a": "Cuando es posible, programamos el colado en la parte más fresca del día, tenemos la cuadrilla y las herramientas listas antes de que llegue el camión y mantenemos el concreto nuevo en fraguado para que no se seque demasiado rápido al sol.",
                },
            ],
        },
    },
    # ---------------------------------------------------------------- Rockmart
    {
        "slug": "rockmart",
        "name": "Rockmart",
        "county": "Polk",
        "nearby": ["aragon", "dallas", "rome"],
        "services": ["concrete-slabs", "driveways", "patios", "retaining-walls-fire-pits"],
        "en": {
            "title": "Concrete Contractor for Rockmart, GA | R&A Concrete",
            "description": "Shop and garage slabs, long driveways and patios in Rockmart and around Polk County. R&A Concrete is a short drive west on US 278 from our Dallas base.",
            "h1": "Rockmart, GA concrete slabs, driveways and patios",
            "lede": "Rockmart is a Polk County town west of Dallas on US 278, with a slate quarrying past and Euharlee Creek running through downtown. R&A builds slabs, driveways, patios and walls here.",
            "sections": [
                {
                    "h2": "West on 278 from Dallas",
                    "paras": [
                        "From R&A’s base in Dallas, Rockmart is straight out US 278 to the west, across the Paulding line into Polk County. The Silver Comet Trail runs through town as well, which says something about the setting: a small downtown along the creek, hills around it and a lot of open land beyond.",
                        "That setting shapes the work. Fewer jobs here are about matching a builder’s concrete in a tight subdivision, and more are practical upgrades on property with room to spare: a slab for a new shop, a paved stretch of a long drive, a patio behind an older house.",
                    ],
                },
                {
                    "h2": "Bigger parcels, long drives, outbuildings",
                    "paras": [
                        "Outside the center of town, many Rockmart properties sit on larger parcels: houses set back from the road, long gravel driveways, and room for a detached garage, a shop or a barn. That is where slab work comes in. A shop or shed needs a slab formed square, built on a compacted base and reinforced for what will sit on it, whether that is a truck, a tractor or a workbench.",
                        "Long driveways raise their own questions. On a slope, a gravel drive washes out in every hard rain and needs fresh stone every year or two. Concrete holds up, as long as it is built to shed water off to the side instead of channeling it down the middle. We look at where the runoff wants to go before deciding on pitch, joints and whether a section needs a turnout or a culvert crossing planned around it.",
                        "Closer to Euharlee Creek and other low ground, drainage deserves extra attention, and on hillside lots a retaining wall can turn a steep backyard into a level spot for a patio.",
                    ],
                },
                {
                    "h2": "City of Rockmart or Polk County",
                    "paras": [
                        "Inside the city limits, permits generally go through the City of Rockmart. Outside them, unincorporated Polk County is usually the office to ask. Keep in mind the county seat is Cedartown, not Rockmart, so county offices may be a drive away. Confirm with the right office before the work is scheduled.",
                        "If a driveway connects to US 278 or another state route, GDOT is involved in that connection.",
                    ],
                },
            ],
            "service_notes": {
                "concrete-slabs": "Shops, detached garages and equipment pads are a natural fit on the larger parcels around Rockmart.",
                "driveways": "A long gravel drive on a Rockmart hillside can be replaced with concrete pitched to shed water instead of washing out.",
                "patios": "In-town Rockmart lots often have room behind the house for a simple, well-drained back patio.",
                "retaining-walls-fire-pits": "Hillside lots around Rockmart can use a retaining wall to create a level area for a patio or fire pit.",
            },
            "faqs": [
                {
                    "q": "Can you pour a slab for a shop or barn outside Rockmart?",
                    "a": "Yes, slabs for garages, sheds, workshops and equipment are a core service. Tell us the size, what will sit on the slab and how a concrete truck would reach the spot, and send a few photos.",
                },
                {
                    "q": "Where do I ask about permits near Rockmart?",
                    "a": "Inside city limits, start with the City of Rockmart. Outside them, it is generally unincorporated Polk County, whose offices are in Cedartown. A driveway onto a state route like US 278 also involves GDOT.",
                },
                {
                    "q": "Is concrete worth it for a long driveway?",
                    "a": "That depends on the length, the slope and your budget. We can walk the driveway, talk about which sections cause the most trouble and give you an estimate for the whole run or the worst part first.",
                },
            ],
        },
        "es": {
            "title": "Contratista de concreto para Rockmart, GA | R&A Concrete",
            "description": "Losas para talleres y garajes, entradas largas y patios en Rockmart y el condado de Polk. R&A Concrete queda cerca, al oeste de Dallas por la US 278.",
            "h1": "Losas, entradas de autos y patios de concreto en Rockmart, GA",
            "lede": "Rockmart es una ciudad del condado de Polk al oeste de Dallas por la US 278, con historia de canteras de pizarra y el arroyo Euharlee cruzando el centro. R&A construye losas, entradas de autos, patios y muros aquí.",
            "sections": [
                {
                    "h2": "Al oeste por la 278 desde Dallas",
                    "paras": [
                        "Desde la base de R&A en Dallas, Rockmart queda derecho por la US 278 hacia el oeste, pasando la línea de Paulding al condado de Polk. El sendero Silver Comet también cruza la ciudad, lo que dice mucho del lugar: un centro pequeño junto al arroyo, lomas alrededor y mucho terreno abierto más allá.",
                        "Ese entorno define el trabajo. Aquí hay menos proyectos de igualar el concreto del constructor en un fraccionamiento apretado y más mejoras prácticas en propiedades con espacio de sobra: una losa para un taller nuevo, un tramo pavimentado de una entrada larga, un patio detrás de una casa antigua.",
                    ],
                },
                {
                    "h2": "Terrenos grandes, entradas largas y construcciones anexas",
                    "paras": [
                        "Fuera del centro, muchas propiedades de Rockmart están en parcelas grandes: casas alejadas de la calle, entradas largas de grava y espacio para un garaje separado, un taller o un granero. Ahí entra el trabajo de losas. Un taller o una bodega necesita una losa con cimbra a escuadra, sobre una base compactada y reforzada para lo que va a cargar, sea una camioneta, un tractor o un banco de trabajo.",
                        "Las entradas largas tienen sus propios retos. En pendiente, una entrada de grava se deslava con cada aguacero y necesita piedra nueva cada año o dos. El concreto resiste, siempre que se construya para sacar el agua hacia los lados en vez de dejarla correr por el centro. Revisamos hacia dónde quiere ir el escurrimiento antes de decidir la pendiente, las juntas y si hace falta planear un desvío o un paso de alcantarilla.",
                        "Cerca del arroyo Euharlee y de otras zonas bajas, el desagüe requiere más cuidado, y en terrenos en ladera un muro de contención puede convertir un patio empinado en un área plana para un patio de concreto.",
                    ],
                },
                {
                    "h2": "Ciudad de Rockmart o condado de Polk",
                    "paras": [
                        "Dentro de los límites de la ciudad, los permisos por lo general se tramitan con la ciudad de Rockmart. Fuera de ellos, normalmente le corresponde al condado de Polk. Tome en cuenta que la sede del condado es Cedartown, no Rockmart, así que las oficinas del condado pueden quedar lejos. Confirme con la oficina correcta antes de programar el trabajo.",
                        "Si una entrada de autos conecta con la US 278 u otra carretera estatal, el GDOT interviene en esa conexión.",
                    ],
                },
            ],
            "service_notes": {
                "concrete-slabs": "Talleres, garajes separados y bases para equipo encajan bien en las parcelas grandes alrededor de Rockmart.",
                "driveways": "Una entrada larga de grava en una ladera de Rockmart puede cambiarse por concreto con pendiente para sacar el agua.",
                "patios": "Los terrenos dentro de Rockmart suelen tener espacio detrás de la casa para un patio sencillo y con buen desagüe.",
                "retaining-walls-fire-pits": "En los terrenos en ladera de Rockmart, un muro de contención crea un área plana para un patio o una fogata.",
            },
            "faqs": [
                {
                    "q": "¿Pueden colar una losa para un taller o granero cerca de Rockmart?",
                    "a": "Sí, las losas para garajes, bodegas, talleres y equipo son uno de nuestros servicios principales. Díganos el tamaño, qué va a cargar la losa y cómo llegaría un camión de concreto al lugar, y envíenos algunas fotos.",
                },
                {
                    "q": "¿Dónde pregunto por permisos cerca de Rockmart?",
                    "a": "Dentro de la ciudad, empiece con la ciudad de Rockmart. Fuera de ella, por lo general le corresponde al condado de Polk, con oficinas en Cedartown. Una entrada a una carretera estatal como la US 278 también involucra al GDOT.",
                },
                {
                    "q": "¿Vale la pena el concreto para una entrada de autos larga?",
                    "a": "Depende del largo, la pendiente y su presupuesto. Podemos recorrer la entrada, ver qué tramos dan más problemas y darle un estimado para todo el trayecto o primero para la parte peor.",
                },
            ],
        },
    },
    # ------------------------------------------------------------------ Aragon
    {
        "slug": "aragon",
        "name": "Aragon",
        "county": "Polk",
        "nearby": ["rockmart", "rome", "dallas"],
        "services": ["concrete-slabs", "driveways", "sidewalks-walkways", "patios"],
        "en": {
            "title": "Concrete Driveways & Slabs in Aragon, GA | R&A Concrete",
            "description": "Practical concrete for Aragon, GA: slabs for sheds and equipment, driveway aprons, walks and patios on rural Polk County lots, built on a solid gravel base.",
            "h1": "Aragon, GA concrete slabs, driveways and walks",
            "lede": "Aragon is a small city in Polk County, a short drive from Rockmart. R&A takes on the practical jobs that small-town and rural properties call for: slabs, driveways, walks and patios.",
            "sections": [
                {
                    "h2": "Small town, practical projects",
                    "paras": [
                        "Aragon is a small place, and most concrete work here is practical rather than showy. A slab for a new storage building. A pad for a generator or an outdoor unit. A walk that keeps mud out of the house. A concrete apron where a gravel driveway meets the paved road, so the edge stops crumbling and the stone stops washing into the street.",
                        "These jobs are not large, but they get the same base, steel and finish as anything else we pour. A small slab that settles or cracks is just as frustrating as a big one.",
                        "If you are not sure a job is worth pouring, describe what you need it to do. Sometimes a small slab or a short walk solves a daily nuisance that has been there for years.",
                    ],
                },
                {
                    "h2": "Building on rural ground",
                    "paras": [
                        "Many properties around Aragon sit on open or partly wooded land, with older homes and outbuildings. The soil is the red clay found across this part of Georgia: it holds water, swells when wet and shrinks as it dries. A slab poured straight onto loose clay will move. We strip soft material, place and compact a gravel base, and add a vapor barrier where the slab will sit under a building.",
                        "Access matters on rural lots too. Before we schedule a pour, we look at how the concrete truck will reach the spot, whether the ground is firm enough after rain and whether the slab can be reached directly or needs another plan. Winter freezes are not frequent here, but they happen, so good drainage around the concrete keeps water from sitting where it can freeze.",
                    ],
                },
                {
                    "h2": "Permits around Aragon",
                    "paras": [
                        "Aragon has its own city government, so properties inside the city limits generally ask the city about permits. Parcels outside the limits fall under unincorporated Polk County. Rural addresses can be confusing, so check before scheduling.",
                        "From our Dallas base, the trip runs west through Paulding into Polk County, near Rockmart. We plan pour day so the truck, the crew and the weather all line up.",
                    ],
                },
            ],
            "service_notes": {
                "concrete-slabs": "Storage buildings, generator pads and equipment slabs are some of the most useful concrete on rural Aragon properties.",
                "driveways": "A concrete apron or a paved section on a gravel drive can stop washouts where an Aragon driveway meets the road.",
                "sidewalks-walkways": "A simple walk from the driveway to the door keeps red clay mud out of the house on rural lots.",
                "patios": "A modest back patio gives an older Aragon home a clean, level place to sit outside.",
            },
            "faqs": [
                {
                    "q": "Will R&A take a small job in Aragon?",
                    "a": "Tell us about it. Small slabs, pads, aprons and walks are part of the work we do. Text a few photos and the rough size, and we will talk through whether and how it fits our schedule.",
                },
                {
                    "q": "Who handles permits for concrete work in Aragon?",
                    "a": "If your property is inside Aragon city limits, ask the city. If it is outside, unincorporated Polk County is generally the office to check with.",
                },
                {
                    "q": "What goes under a shed or storage building slab?",
                    "a": "We strip soft soil, place and compact a gravel base, and add a vapor barrier and steel for a slab that will sit under a building. That helps keep moisture down and the slab steady on clay.",
                },
            ],
        },
        "es": {
            "title": "Entradas de autos y losas en Aragon, GA | R&A Concrete",
            "description": "Concreto práctico para Aragon, GA: losas para bodegas y equipo, accesos, caminos y patios en terrenos rurales de Polk, sobre una base de grava firme.",
            "h1": "Losas, entradas de autos y caminos de concreto en Aragon, GA",
            "lede": "Aragon es una ciudad pequeña del condado de Polk, cerca de Rockmart. R&A hace los trabajos prácticos que piden las propiedades rurales y de pueblo: losas, entradas de autos, caminos y patios.",
            "sections": [
                {
                    "h2": "Pueblo pequeño, proyectos prácticos",
                    "paras": [
                        "Aragon es un lugar pequeño, y la mayoría de los trabajos de concreto aquí son prácticos más que decorativos. Una losa para una bodega nueva. Una base para un generador o una unidad exterior. Un camino que evita meter lodo a la casa. Un acceso de concreto donde la entrada de grava llega a la calle pavimentada, para que la orilla deje de desmoronarse y la piedra no se vaya a la calle.",
                        "No son trabajos grandes, pero llevan la misma base, el mismo acero y el mismo acabado que cualquier otro colado. Una losa pequeña que se hunde o se agrieta molesta tanto como una grande.",
                        "Si no está seguro de que valga la pena colar, cuéntenos qué necesita que resuelva. A veces una losa pequeña o un camino corto acaba con una molestia diaria que lleva años ahí.",
                    ],
                },
                {
                    "h2": "Construir sobre terreno rural",
                    "paras": [
                        "Muchas propiedades alrededor de Aragon están en terreno abierto o con árboles, con casas antiguas y construcciones anexas. El suelo es la arcilla roja de esta parte de Georgia: retiene agua, se hincha al mojarse y se encoge al secarse. Una losa colada directo sobre arcilla suelta se moverá. Quitamos el material blando, colocamos y compactamos una base de grava y ponemos barrera de vapor cuando la losa va debajo de una construcción.",
                        "En terrenos rurales también importa el acceso. Antes de programar el colado revisamos cómo llegará el camión de concreto, si el suelo está firme después de la lluvia y si se puede llegar directo a la losa o hace falta otro plan. Las heladas no son frecuentes aquí, pero ocurren, así que un buen desagüe evita que el agua se quede donde puede congelarse.",
                    ],
                },
                {
                    "h2": "Permisos en Aragon",
                    "paras": [
                        "Aragon tiene su propio gobierno municipal, así que las propiedades dentro de sus límites por lo general consultan los permisos con la ciudad. Las parcelas fuera de ellos le corresponden al condado de Polk. Las direcciones rurales pueden confundir, así que verifíquelo antes de programar.",
                        "Desde nuestra base en Dallas, el viaje va hacia el oeste por Paulding hasta el condado de Polk, cerca de Rockmart. Planeamos el día del colado para que el camión, la cuadrilla y el clima coincidan.",
                    ],
                },
            ],
            "service_notes": {
                "concrete-slabs": "Bodegas, bases para generador y losas para equipo son de lo más útil en las propiedades rurales de Aragon.",
                "driveways": "Un acceso de concreto o un tramo pavimentado en una entrada de grava evita deslaves donde la entrada llega a la calle.",
                "sidewalks-walkways": "Un camino sencillo de la entrada a la puerta mantiene el lodo de arcilla roja fuera de la casa.",
                "patios": "Un patio trasero modesto le da a una casa antigua de Aragon un lugar limpio y nivelado para sentarse afuera.",
            },
            "faqs": [
                {
                    "q": "¿R&A acepta trabajos pequeños en Aragon?",
                    "a": "Cuéntenos. Losas pequeñas, bases, accesos y caminos son parte de nuestro trabajo. Envíe por mensaje algunas fotos y el tamaño aproximado, y vemos si encaja en nuestro calendario y cómo.",
                },
                {
                    "q": "¿Quién otorga los permisos para concreto en Aragon?",
                    "a": "Si su propiedad está dentro de los límites de Aragon, consulte con la ciudad. Si está fuera, por lo general debe verificar con el condado de Polk.",
                },
                {
                    "q": "¿Qué lleva debajo una losa para bodega?",
                    "a": "Quitamos la tierra blanda, colocamos y compactamos una base de grava, y ponemos barrera de vapor y acero cuando la losa va debajo de una construcción. Así se reduce la humedad y la losa se mantiene firme sobre la arcilla.",
                },
            ],
        },
    },
    # ------------------------------------------------------------ Cartersville
    {
        "slug": "cartersville",
        "name": "Cartersville",
        "county": "Bartow",
        "nearby": ["acworth", "kennesaw", "rome"],
        "services": ["patios", "stamped-colored-concrete", "retaining-walls-fire-pits", "driveways", "hardscape-pavers"],
        "en": {
            "title": "Cartersville, GA Concrete Contractor | R&A Concrete",
            "description": "Stamped patios, retaining walls, fire pits and driveways in Cartersville and Bartow County, planned for sloped lots near the Etowah River and Lake Allatoona.",
            "h1": "Concrete patios, walls and driveways in Cartersville, GA",
            "lede": "Cartersville is the Bartow County seat, on I-75 north of our Dallas base. R&A builds patios, stamped concrete, walls and driveways for homes and businesses in and around town.",
            "sections": [
                {
                    "h2": "Between the Etowah and Lake Allatoona",
                    "paras": [
                        "Cartersville has the Etowah River to the south of downtown and Lake Allatoona to the east, and the land in between rises and falls. Homes range from older houses close to downtown to newer neighborhoods built as people moved up the I-75 corridor.",
                        "Bartow County also has plenty of land outside town, where a detached garage or equipment slab is often the first project on the list.",
                        "Lots near the lake often slope hard toward the water. That is where retaining walls, steps and level patio pads earn their place, turning a hillside you only look at into a yard you can use. Allatoona is a Corps of Engineers lake, so before planning anything near the shoreline, confirm exactly where your property line ends.",
                    ],
                },
                {
                    "h2": "Patios with a finished look",
                    "paras": [
                        "Many Cartersville homeowners want an outdoor space that looks complete: a stamped or colored patio, a sitting wall around a fire pit, a walk that matches. Stamped concrete takes planning before the truck arrives. The pattern, color and release are chosen ahead of time, and the crew stamps at the right moment as the concrete sets. In August heat that moment comes fast, so the crew and tools are staged before the first yard is placed.",
                        "Sealing stamped work afterward helps protect the color. We can talk through how a finish will hold up in full sun versus shade, and where pavers might suit the space better than poured concrete.",
                    ],
                },
                {
                    "h2": "Permits in Cartersville and Bartow County",
                    "paras": [
                        "Inside the city limits, the City of Cartersville is generally where to start for permits. Outside the city, unincorporated Bartow County handles it. Ask before the work is scheduled, and check with your HOA if you have one.",
                        "Commercial work with a driveway onto a state route such as US 41 also involves GDOT for that connection.",
                        "From our Dallas base, Cartersville is north through Paulding and into Bartow County. On larger jobs, such as a patio with walls and a fire pit, we plan the work in stages so the walls, the base and the pour each happen in the right order.",
                    ],
                },
            ],
            "service_notes": {
                "patios": "A level patio pad makes the most of sloped Cartersville backyards, especially on lots that fall toward the lake.",
                "stamped-colored-concrete": "Stamped and colored concrete gives Cartersville patios and walks the look of stone or slate with the strength of a poured slab.",
                "retaining-walls-fire-pits": "Retaining walls hold the steep grades common near Lake Allatoona, and a sitting wall and fire pit can finish the space.",
                "driveways": "Cartersville driveways on hilly lots need careful pitch and joints so they shed water instead of channeling it to the garage.",
                "hardscape-pavers": "Pavers and borders tie a Cartersville patio, walk and wall together into one outdoor space.",
            },
            "faqs": [
                {
                    "q": "Can you build a patio on a sloped lot near Lake Allatoona?",
                    "a": "Often, with the right plan. A retaining wall or steps can create a level pad on a slope. Confirm your property line first, since land along the lake is managed by the Corps of Engineers, then send us photos and a rough idea of the space.",
                },
                {
                    "q": "Who issues permits for concrete work in Cartersville?",
                    "a": "Inside city limits, start with the City of Cartersville. Outside the city, unincorporated Bartow County is generally the office to ask. Driveway connections to a state route involve GDOT as well.",
                },
                {
                    "q": "Does stamped concrete fade in full sun?",
                    "a": "Color can soften over time in strong sun. Sealing after the pour and resealing as needed helps protect it. We can talk through color choices for a sunny patio versus a shaded one.",
                },
            ],
        },
        "es": {
            "title": "Contratista de concreto en Cartersville, GA | R&A Concrete",
            "description": "Patios estampados, muros de contención, fogatas y entradas de autos en Cartersville y Bartow, para terrenos con pendiente cerca del Etowah y Allatoona.",
            "h1": "Patios, muros y entradas de autos de concreto en Cartersville, GA",
            "lede": "Cartersville es la sede del condado de Bartow, junto a la I-75 al norte de nuestra base en Dallas. R&A construye patios, concreto estampado, muros y entradas de autos para casas y negocios de la zona.",
            "sections": [
                {
                    "h2": "Entre el río Etowah y el lago Allatoona",
                    "paras": [
                        "Cartersville tiene el río Etowah al sur del centro y el lago Allatoona al este, y el terreno entre ambos sube y baja. Hay desde casas antiguas cerca del centro hasta fraccionamientos nuevos que llegaron con el crecimiento a lo largo de la I-75.",
                        "El condado de Bartow también tiene mucho terreno fuera de la ciudad, donde la losa de un garaje separado o para equipo suele ser el primer proyecto.",
                        "Los terrenos cerca del lago suelen tener pendiente fuerte hacia el agua. Ahí es donde los muros de contención, los escalones y las bases niveladas para patio valen la pena, porque convierten una ladera que solo se mira en un jardín que se usa. Allatoona es un lago del Cuerpo de Ingenieros, así que antes de planear algo cerca de la orilla confirme exactamente dónde termina su propiedad.",
                    ],
                },
                {
                    "h2": "Patios con acabado completo",
                    "paras": [
                        "Muchos propietarios en Cartersville quieren un espacio exterior que se vea terminado: un patio de concreto estampado o de color, un muro para sentarse alrededor de una fogata, un camino que combine. El concreto estampado se planea antes de que llegue el camión. El diseño, el color y el desmoldante se eligen con anticipación, y la cuadrilla estampa en el momento justo mientras el concreto fragua. Con el calor de agosto ese momento llega rápido, así que la cuadrilla y las herramientas están listas antes de colocar la primera yarda.",
                        "Sellar el trabajo estampado ayuda a proteger el color. Podemos comentar cómo se comporta un acabado a pleno sol o a la sombra, y dónde los adoquines podrían quedar mejor que el concreto colado.",
                    ],
                },
                {
                    "h2": "Permisos en Cartersville y el condado de Bartow",
                    "paras": [
                        "Dentro de los límites de la ciudad, por lo general se empieza con la ciudad de Cartersville. Fuera de ella, le corresponde al condado de Bartow. Pregunte antes de programar el trabajo y consulte a su asociación de propietarios si la tiene.",
                        "Los trabajos comerciales con una entrada a una carretera estatal, como la US 41, también involucran al GDOT para esa conexión.",
                        "Desde nuestra base en Dallas, Cartersville queda al norte, pasando Paulding hasta el condado de Bartow. En trabajos grandes, como un patio con muros y fogata, planeamos por etapas para que los muros, la base y el colado se hagan en el orden correcto.",
                    ],
                },
            ],
            "service_notes": {
                "patios": "Una base nivelada para patio aprovecha al máximo los jardines con pendiente de Cartersville, sobre todo los que bajan hacia el lago.",
                "stamped-colored-concrete": "El concreto estampado y de color da a patios y caminos el aspecto de piedra o pizarra con la resistencia de una losa colada.",
                "retaining-walls-fire-pits": "Los muros de contención sostienen las pendientes cerca del lago Allatoona, y un muro para sentarse con fogata completa el espacio.",
                "driveways": "Las entradas de autos en terrenos con lomas necesitan pendiente y juntas bien planeadas para sacar el agua en vez de llevarla al garaje.",
                "hardscape-pavers": "El hardscape y los adoquines unen el patio, el camino y el muro en un solo espacio exterior.",
            },
            "faqs": [
                {
                    "q": "¿Pueden hacer un patio en un terreno con pendiente cerca del lago Allatoona?",
                    "a": "Muchas veces sí, con el plan adecuado. Un muro de contención o unos escalones pueden crear una base nivelada. Primero confirme su límite de propiedad, ya que el terreno junto al lago lo administra el Cuerpo de Ingenieros, y luego envíenos fotos y una idea del espacio.",
                },
                {
                    "q": "¿Quién otorga los permisos para concreto en Cartersville?",
                    "a": "Dentro de la ciudad, empiece con la ciudad de Cartersville. Fuera de ella, por lo general le corresponde al condado de Bartow. Las conexiones de entradas a carreteras estatales también involucran al GDOT.",
                },
                {
                    "q": "¿El concreto estampado pierde color a pleno sol?",
                    "a": "El color puede suavizarse con el tiempo bajo sol fuerte. Sellarlo después del colado y volver a sellarlo cuando haga falta ayuda a protegerlo. Podemos ver opciones de color para un patio soleado o uno con sombra.",
                },
            ],
        },
    },
    # -------------------------------------------------------------------- Rome
    {
        "slug": "rome",
        "name": "Rome",
        "county": "Floyd",
        "nearby": ["aragon", "rockmart", "cartersville"],
        "services": ["concrete-slabs", "patios", "driveways", "retaining-walls-fire-pits"],
        "en": {
            "title": "Concrete Slabs & Patios in Rome, GA | R&A Concrete",
            "description": "R&A Concrete built the two-day Rome, GA slab in our work photos: forms, gravel base, vapor barrier, steel, pour and finish. Slabs, patios and drives in Rome.",
            "h1": "Concrete slabs, patios and driveways in Rome, GA",
            "lede": "Rome is the Floyd County seat, where the Etowah and Oostanaula rivers meet to form the Coosa. It is also where R&A built the slab shown step by step in our work photos.",
            "sections": [
                {
                    "h2": "A Rome slab, start to finish",
                    "paras": [
                        "The slab in R&A’s work photos was built in Rome, GA, over two days. Day one was preparation: forms set to line and grade, a compacted gravel base, a vapor barrier, and steel placed and tied. Day two was the pour, followed by the finish.",
                        "That sequence is the same whether the slab is for a shop, a garage, a shed or a patio. The steps you cannot see once the concrete is down are the ones that decide how it holds up: how firm the base is, whether the barrier keeps ground moisture out, and whether the steel sits in the slab instead of on the dirt.",
                    ],
                },
                {
                    "h2": "Hills, rivers and older neighborhoods",
                    "paras": [
                        "Rome is known as a city of hills, and the lots show it: steep driveways, terraced yards and houses set well above the street. Steep grades make retaining walls and well-planned steps useful, and they make driveway pitch something to get right the first time.",
                        "Near the rivers, low ground calls for care with drainage and grade, and it is worth knowing whether a property sits in a floodplain before planning new concrete. Older neighborhoods close to downtown have aging walks and drives that have been patched for years, while newer homes on the edges of town often have room for a patio or a detached garage slab.",
                        "Whatever the lot, the approach is the one used on that Rome slab: a solid base, steel where it belongs, joints placed to control cracking, and a finish suited to how the surface will be used.",
                    ],
                },
                {
                    "h2": "City of Rome or Floyd County",
                    "paras": [
                        "Properties inside the Rome city limits and those in unincorporated Floyd County may go through different processes for permits, so ask which applies to your address before work is scheduled. Driveway connections to state routes such as US 27 or GA 20 involve GDOT.",
                        "Rome is a longer trip from our Dallas base than the Paulding towns, so we plan pour days carefully, with materials, crew and weather lined up before the truck is called.",
                    ],
                },
            ],
            "service_notes": {
                "concrete-slabs": "R&A has already built a slab in Rome, and garage, shop and shed slabs fit the room many Rome properties have.",
                "patios": "Terraced Rome backyards can take a level patio set into the slope with drainage planned around it.",
                "driveways": "Steep Rome driveways need pitch, joints and a finish chosen for traction and runoff.",
                "retaining-walls-fire-pits": "Retaining walls help hold Rome’s hillside yards and create flat ground for a sitting wall or fire pit.",
            },
            "faqs": [
                {
                    "q": "Has R&A worked in Rome before?",
                    "a": "Yes. The slab shown in our work photos was built in Rome, GA, over two days: forms, gravel base, vapor barrier and steel, then the pour and finish.",
                },
                {
                    "q": "Who handles permits for concrete in Rome, GA?",
                    "a": "It depends on whether you are inside Rome city limits or in unincorporated Floyd County, so ask the local building office which applies to your address. A driveway connection to a state route like US 27 also involves GDOT.",
                },
                {
                    "q": "Can you pour a driveway on a steep Rome lot?",
                    "a": "Steep driveways take careful planning for pitch, joints, drainage and a finish with grip. Send photos from the street and from the top of the drive, and we can talk through what the site needs.",
                },
            ],
        },
        "es": {
            "title": "Losas y patios de concreto en Rome, GA | R&A Concrete",
            "description": "R&A Concrete construyó en dos días la losa de Rome, GA de nuestras fotos: cimbra, base de grava, barrera de vapor, acero, colado y acabado. Losas y patios.",
            "h1": "Losas, patios y entradas de autos de concreto en Rome, GA",
            "lede": "Rome es la sede del condado de Floyd, donde los ríos Etowah y Oostanaula se unen para formar el Coosa. También es donde R&A construyó la losa que aparece paso a paso en nuestras fotos de trabajos.",
            "sections": [
                {
                    "h2": "Una losa en Rome, de principio a fin",
                    "paras": [
                        "La losa de las fotos de trabajos de R&A se construyó en Rome, GA, en dos días. El primer día fue de preparación: cimbra a línea y nivel, base de grava compactada, barrera de vapor y acero colocado y amarrado. El segundo día fue el colado, seguido del acabado.",
                        "Esa secuencia es la misma si la losa es para un taller, un garaje, una bodega o un patio. Los pasos que ya no se ven cuando el concreto está puesto son los que deciden cómo va a resistir: qué tan firme es la base, si la barrera detiene la humedad del suelo y si el acero queda dentro de la losa y no sobre la tierra.",
                    ],
                },
                {
                    "h2": "Lomas, ríos y colonias antiguas",
                    "paras": [
                        "Rome es conocida como una ciudad de colinas, y los terrenos lo demuestran: entradas de autos empinadas, jardines en terrazas y casas muy por encima de la calle. Las pendientes fuertes hacen útiles los muros de contención y los escalones bien planeados, y obligan a acertar a la primera con la pendiente de la entrada.",
                        "Cerca de los ríos, las zonas bajas piden cuidado con el desagüe y los niveles, y conviene saber si una propiedad está en zona inundable antes de planear concreto nuevo. Las colonias antiguas cerca del centro tienen banquetas y entradas parchadas por años, mientras que las casas nuevas en las orillas de la ciudad suelen tener espacio para un patio o la losa de un garaje separado.",
                        "Sea cual sea el terreno, el método es el mismo de aquella losa en Rome: una base firme, el acero donde debe ir, juntas para controlar el agrietamiento y un acabado adecuado al uso de la superficie.",
                    ],
                },
                {
                    "h2": "Ciudad de Rome o condado de Floyd",
                    "paras": [
                        "Las propiedades dentro de los límites de Rome y las del condado de Floyd pueden seguir procesos distintos para los permisos, así que pregunte cuál aplica a su dirección antes de programar el trabajo. Las conexiones de entradas a carreteras estatales como la US 27 o la GA 20 involucran al GDOT.",
                        "Rome queda más lejos de nuestra base en Dallas que las ciudades de Paulding, así que planeamos con cuidado el día del colado, con materiales, cuadrilla y clima coordinados antes de pedir el camión.",
                    ],
                },
            ],
            "service_notes": {
                "concrete-slabs": "R&A ya construyó una losa en Rome, y las losas para garaje, taller o bodega encajan con el espacio de muchas propiedades.",
                "patios": "Los jardines en terrazas de Rome admiten un patio nivelado dentro de la pendiente, con el desagüe planeado alrededor.",
                "driveways": "Las entradas empinadas de Rome necesitan pendiente, juntas y un acabado elegidos para el agarre y el escurrimiento.",
                "retaining-walls-fire-pits": "Los muros de contención sostienen los jardines en ladera de Rome y crean terreno plano para un muro para sentarse o una fogata.",
            },
            "faqs": [
                {
                    "q": "¿R&A ha trabajado antes en Rome?",
                    "a": "Sí. La losa de nuestras fotos de trabajos se construyó en Rome, GA, en dos días: cimbra, base de grava, barrera de vapor y acero, y luego el colado y el acabado.",
                },
                {
                    "q": "¿Quién otorga los permisos para concreto en Rome, GA?",
                    "a": "Depende de si está dentro de los límites de Rome o en el condado de Floyd, así que pregunte en la oficina de construcción local cuál aplica a su dirección. Una entrada a una carretera estatal como la US 27 también involucra al GDOT.",
                },
                {
                    "q": "¿Pueden colar una entrada de autos en un terreno empinado de Rome?",
                    "a": "Las entradas empinadas requieren planear bien la pendiente, las juntas, el desagüe y un acabado con buen agarre. Envíenos fotos desde la calle y desde la parte alta de la entrada, y vemos lo que necesita el terreno.",
                },
            ],
        },
    },
]
