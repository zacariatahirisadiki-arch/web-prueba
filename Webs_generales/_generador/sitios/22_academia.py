SITIO = dict(
    carpeta="22_Academia",
    arquetipo="periodico",
    estilo="Cuaderno escolar: papel con cuadrícula, azul tinta y rojo corrección, cabecera tipo boletín, asignaturas en columnas y tarifas",
    tipo="Academia y clases particulares",
    schema_tipo="EducationalOrganization",
    nombre="Tu Academia",
    nombre_corto="Academia",
    inicial="A",
    favicon_radio=8,
    logo_a="Tu",
    logo_b="Academia",
    lema="Clases de refuerzo, idiomas y preparación de exámenes en grupos reducidos.",
    meta_desc="Academia de clases particulares y de refuerzo: Primaria, ESO, Bachillerato, selectividad, idiomas y técnicas de estudio en grupos reducidos. Primera clase gratis.",
    fuentes=["Zilla Slab:ital,wght@0,500;0,700;1,500", "Literata:ital,opsz,wght@0,7..72,400..600;1,7..72,400", "Lexend:wght@500;600"],
    familias=dict(display="'Zilla Slab', Georgia, serif", body="'Literata', Georgia, serif", sans="'Lexend', system-ui, sans-serif"),
    colores=dict(
        bg="#f8f9fb", bg_2="#eaf0f8", surface="#ffffff",
        ink="#16233b", ink_soft="#3d4a63", ink_mute="#626e85",
        accent="#2348a8", accent_2="#e0453a", accent_ink="#d23a2f",
        on_accent="#ffffff", line="rgba(22,35,59,.14)",
    ),
    nav=[("#asignaturas", "Asignaturas"), ("#tarifas", "Tarifas"), ("#metodo", "Método"), ("#visita", "Horario")],
    cta=dict(
        texto="Reservar clase gratis", corto="Clase gratis",
        mensaje="Hola, quería información para mi hijo/a (curso: ___, asignatura: ___).",
        wa_linea="Primera clase gratis y sin compromiso",
    ),
    periodico=dict(
        fecha_defecto="Curso escolar",
        edicion="Matrícula abierta",
        lema_cabecera="Boletín de clases, repasos y buenas notas",
    ),
    hero=dict(
        kicker="Tema 1 · Aprobar sin agobios",
        titulo="Aprender se puede <em>aprender</em>.",
        sub="Clases de refuerzo en grupos de máximo 6 alumnos, profesores titulados y un seguimiento que las familias reciben cada mes.",
        firma="Apuntes de la dirección · Lectura de 1 minuto",
        cuerpo=[
            "Muchos alumnos no suspenden por falta de capacidad, sino porque nadie les ha enseñado a organizarse. Por eso no solo explicamos el temario: enseñamos a planificar, a resumir y a preparar un examen.",
            "Trabajamos en grupos pequeños, por curso y asignatura, para que cada alumno pueda preguntar y el profesor tenga tiempo de corregir. Si un alumno necesita más atención, ofrecemos clases individuales.",
            "Las familias reciben un informe mensual con la asistencia, las notas y en qué hay que mejorar. Y, si hay un examen importante, lo preparamos juntos con simulacros reales.",
        ],
        recuadro_k="Matrícula abierta",
        recuadro_t="Primera clase gratis",
        recuadro_d="Ven a probar sin compromiso. Hacemos una prueba de nivel y te recomendamos el grupo adecuado.",
        icono="📚",
        cta2="Ver asignaturas", cta2_href="#asignaturas",
    ),
    catalogo=dict(
        id="asignaturas",
        kicker="El temario",
        titulo="Asignaturas y <em>cursos</em>",
        intro="Grupos de máximo 6 alumnos, organizados por curso y nivel.",
        nota="¿Tu asignatura no aparece? Pregúntanos: casi siempre tenemos profesor.",
        grupos=[
            dict(titulo="Primaria y ESO", lista=[
                dict(nombre="Matemáticas", precio="ESO", desc="Desde operaciones básicas hasta funciones."),
                dict(nombre="Lengua y comprensión", precio="Todos"),
                dict(nombre="Física y Química", precio="ESO"),
                dict(nombre="Técnicas de estudio", precio="Todos", desc="Organización, esquemas y memoria."),
            ]),
            dict(titulo="Bachillerato", lista=[
                dict(nombre="Matemáticas I y II", precio="1º y 2º"),
                dict(nombre="Física y Química", precio="1º y 2º"),
                dict(nombre="Economía y Empresa", precio="1º y 2º"),
                dict(nombre="Preparación de selectividad", precio="2º", desc="Simulacros y exámenes de años anteriores."),
            ]),
            dict(titulo="Idiomas", lista=[
                dict(nombre="Inglés", precio="A1-C1", desc="Grupos por nivel y edad."),
                dict(nombre="Preparación Cambridge", precio="B1-C1"),
                dict(nombre="Francés", precio="A1-B2"),
                dict(nombre="Conversación adultos", precio="B1+"),
            ]),
        ],
    ),
    manifiesto=dict(
        num="La dirección",
        texto="Un buen profesor no da las respuestas: <em>enseña a encontrarlas</em>.",
    ),
    nosotros=dict(
        kicker="El método",
        titulo="Cómo <em>trabajamos</em>",
        pilares=[
            ("Grupos pequeños", "Máximo 6 alumnos por clase para que nadie se quede atrás."),
            ("Profesores titulados", "Especialistas en cada materia, con experiencia docente."),
            ("Informe a las familias", "Cada mes te contamos cómo va, con datos y propuestas."),
        ],
        datos=[(6, "", "alumnos por grupo"), (89, " %", "de aprobados"), (15, "", "años enseñando")],
    ),
    pasos=dict(
        id="metodo",
        kicker="Para empezar",
        titulo="Tres pasos <em>y a estudiar</em>",
        lista=[
            ("Prueba de nivel", "Una sesión gratuita para conocer al alumno y ver dónde está."),
            ("Plan de estudio", "Grupo, horario y objetivos claros para el trimestre."),
            ("Seguimiento", "Informe mensual a las familias y tutoría cuando haga falta."),
        ],
    ),
    planes=dict(
        id="tarifas",
        kicker="Tarifas",
        titulo="Cuotas <em>mensuales</em>",
        intro="Sin matrícula para alumnos que se apunten este mes. Descuento del 10 % para hermanos.",
        boton="Reservar plaza",
        nota="Material incluido. Clases sueltas de repaso antes de exámenes: 18 € la hora.",
        lista=[
            dict(nombre="1 asignatura", precio="60 €", periodo="/ mes", desc="2 horas semanales.", incluye=["Grupo de máximo 6", "Informe mensual", "Material incluido"]),
            dict(nombre="2 asignaturas", precio="105 €", periodo="/ mes", desc="4 horas semanales.", incluye=["Todo lo anterior", "Técnicas de estudio", "Simulacros de examen"], destacado="El más elegido"),
            dict(nombre="Clase individual", precio="22 €", periodo="/ hora", desc="Atención exclusiva.", incluye=["Horario a tu medida", "Plan personalizado", "Online o presencial"]),
        ],
    ),
    opiniones_titulo="Lo que nos <em>escriben</em>",
    opiniones=[
        ("Mi hijo pasó de suspender matemáticas a sacar un 7. Y lo mejor: ahora se organiza solo.", "Ana R.", "Madre de alumno de 3º ESO"),
        ("Preparé la selectividad aquí y saqué la nota que necesitaba para Medicina. Gracias de corazón.", "Pablo T.", "Exalumno de Bachillerato"),
        ("Los informes mensuales nos ayudan mucho a saber cómo va. Muy profesionales y cercanos.", "Familia Gómez", "Primaria"),
    ],
    horario=[
        ("Lunes", "16:00-21:00"),
        ("Martes", "16:00-21:00"),
        ("Miércoles", "16:00-21:00"),
        ("Jueves", "16:00-21:00"),
        ("Viernes", "16:00-20:00"),
        ("Sábado", "10:00-13:00"),
        ("Domingo", ""),
    ],
    nota_horario="En julio, cursos intensivos de verano por las mañanas para recuperar asignaturas.",
    cta_final=dict(
        titulo="¿Probamos una <em>clase gratis</em>?",
        texto="Escríbenos con el curso y la asignatura, y te proponemos grupo y horario esta misma semana.",
    ),
    faq=[
        ("¿Cuántos alumnos hay por clase?", "Como máximo 6. Así el profesor puede atender a cada uno."),
        ("¿Dais clases online?", "Sí, tanto individuales como en grupo, con pizarra digital compartida."),
        ("¿Se puede empezar a mitad de curso?", "Sí, en cualquier momento. Hacemos una prueba de nivel para ubicar al alumno."),
        ("¿Tenéis cursos de verano?", "Sí, en julio hay intensivos para recuperar asignaturas y repasos para el curso siguiente."),
    ],
    css_extra="""
body { background-image: linear-gradient(rgba(35,72,168,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(35,72,168,.06) 1px, transparent 1px); background-size: 28px 28px; }
.cabecera, .nav, .portada, .cita, .nosotros, .pasos-sec, .planes-sec, .lectores, .faq, .cta-final { background-color: transparent; }
.nav { background: var(--bg); }
.cabecera-marca { color: var(--accent); }
.recuadro { border-color: var(--accent); box-shadow: 8px 8px 0 var(--accent-2); }
.portada-titulo em, .sec-title em { text-decoration: underline wavy var(--accent-2); text-underline-offset: .12em; text-decoration-thickness: 2px; }
""",
)
