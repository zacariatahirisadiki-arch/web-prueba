SITIO = dict(
    carpeta="19_Ferreteria",
    arquetipo="brutal",
    estilo="Brutalista industrial: amarillo señalización y negro, rejilla con filetes, tipografía condensada enorme y cinta de aviso",
    tipo="Ferretería",
    schema_tipo="HardwareStore",
    nombre="Tu Ferretería",
    nombre_corto="Ferretería",
    inicial="F",
    favicon_radio=0,
    logo_a="Tu",
    logo_b="Ferretería",
    lema="Herramientas, bricolaje y el consejo que necesitas para arreglarlo tú mismo.",
    meta_desc="Ferretería de barrio: herramientas, tornillería, pintura, fontanería, electricidad, copia de llaves y mandos, y alquiler de herramientas. Consulta por WhatsApp.",
    fuentes=["Anton", "Barlow:wght@400;500;600;700", "JetBrains Mono:wght@400;700"],
    familias=dict(display="'Anton', Impact, sans-serif", body="'Barlow', system-ui, sans-serif", mono="'JetBrains Mono', ui-monospace, monospace"),
    colores=dict(
        bg="#ffd400", bg_2="#ffe25c", surface="#fff7cc",
        ink="#111111", ink_soft="#2b2b2b", ink_mute="#3d3d3d",
        accent="#111111", accent_2="#ffffff", accent_ink="#111111",
        on_accent="#ffd400", line="rgba(17,17,17,.95)",
    ),
    nav=[("#secciones", "Secciones"), ("#servicios", "Servicios"), ("#nosotros", "Nosotros"), ("#visita", "Horario")],
    cta=dict(
        texto="Consultar por WhatsApp", corto="Consultar",
        mensaje="Hola, ¿tenéis esto? (te mando foto): ",
        wa_linea="Mándanos una foto y te decimos si lo tenemos",
    ),
    hero=dict(
        kicker="[ Ferretería · Bricolaje · Llaves ]",
        titulo="Si se rompe<em>,</em><br>aquí está.",
        sub="Más de 15.000 referencias, desde el tornillo más pequeño hasta la herramienta profesional. Y lo mejor: te explicamos cómo arreglarlo.",
        icono="🔧",
        cta2="Ver secciones", cta2_href="#secciones",
    ),
    marquee=["Copia de llaves", "Mandos de garaje", "Pintura a medida", "Alquiler de herramientas", "Corte de cristal y madera", "Afilado"],
    catalogo=dict(
        id="secciones",
        kicker="Secciones",
        titulo="De todo, <em>y bien elegido</em>",
        intro="Si no lo tenemos, te lo pedimos y en 24-48 horas lo tienes aquí.",
        nota="* Precios orientativos. Descuento para profesionales con cuenta.",
        grupos=[
            dict(titulo="Tienda", lista=[
                dict(nombre="Herramienta manual y eléctrica", desc="Marcas profesionales y gama hogar.", precio="+3.000 ref."),
                dict(nombre="Tornillería y fijación", desc="A granel o en caja, tacos y anclajes.", precio="A peso"),
                dict(nombre="Fontanería y electricidad", desc="Grifos, sifones, enchufes, bombillas y cable.", precio="Repuestos"),
                dict(nombre="Pintura y droguería", desc="Pintura al color que quieras, barnices y limpieza.", precio="A medida", tag="Tintado"),
            ]),
            dict(titulo="Servicios", lista=[
                dict(nombre="Copia de llaves", desc="Normales, de seguridad y de coche.", precio="Desde 2,50 €"),
                dict(nombre="Mandos de garaje", desc="Copia y programación en el momento.", precio="Desde 25 €"),
                dict(nombre="Corte a medida", desc="Madera, tablero, metacrilato y cristal.", precio="Consultar"),
                dict(nombre="Alquiler de herramientas", desc="Taladro percutor, lijadora, decapador…", precio="Desde 10 €/día"),
            ]),
        ],
    ),
    nosotros=dict(
        kicker="Nosotros",
        titulo="Ferreteros <em>de oficio</em>",
        pilares=[
            ("Consejo de verdad", "Te explicamos cómo hacerlo y qué necesitas. Sin venderte de más."),
            ("Si no está, llega", "Pedidos a proveedores cada día. En 24-48 horas lo tienes."),
            ("Para casa y para profesionales", "Atendemos igual al vecino que al instalador."),
        ],
        datos=[(15, ".000+", "referencias"), (50, "", "años en el barrio"), (24, " h", "para pedidos especiales")],
    ),
    pasos=dict(
        id="servicios",
        kicker="¿No sabes qué pieza es?",
        titulo="Mándanos <em>una foto</em>",
        lista=[
            ("Foto", "Haz una foto de la pieza rota o de lo que quieres arreglar."),
            ("Te respondemos", "Te decimos si lo tenemos, el precio y cómo cambiarlo."),
            ("Recoge", "Te lo apartamos para que pases a por él sin esperar."),
        ],
    ),
    opiniones_titulo="Arreglado <em>a la primera</em>",
    opiniones=[
        ("Les llevé un grifo que goteaba y me explicaron cómo cambiar el cartucho. Ahorré un fontanero.", "Luis A.", "Fontanería"),
        ("Copia del mando del garaje en cinco minutos y a mitad de precio que en otros sitios.", "Marta G.", "Mandos de garaje"),
        ("Soy pintor y siempre tienen lo que necesito o me lo consiguen al día siguiente.", "Andrés P.", "Profesional"),
    ],
    horario=[
        ("Lunes", "09:00-13:30,16:30-20:00"),
        ("Martes", "09:00-13:30,16:30-20:00"),
        ("Miércoles", "09:00-13:30,16:30-20:00"),
        ("Jueves", "09:00-13:30,16:30-20:00"),
        ("Viernes", "09:00-13:30,16:30-20:00"),
        ("Sábado", "09:30-13:30"),
        ("Domingo", ""),
    ],
    nota_horario="Profesionales: abrimos a las 08:00 de lunes a viernes para recogida de pedidos.",
    cta_final=dict(
        titulo="¿Qué hay que <em>arreglar</em>?",
        texto="Mándanos una foto por WhatsApp y te decimos si lo tenemos y cómo hacerlo.",
    ),
    faq=[
        ("¿Copiáis llaves de seguridad?", "Sí, la mayoría de llaves de seguridad, de puntos y de coche. Algunas requieren tarjeta de propiedad."),
        ("¿Me podéis mezclar pintura de un color concreto?", "Sí, con máquina de tintado. Trae una muestra o el código del color."),
        ("¿Alquiláis herramientas?", "Sí, por días: taladros percutores, lijadoras, decapadores y más. Se deja una fianza."),
        ("¿Tenéis precio para profesionales?", "Sí, con cuenta de cliente y facturación mensual. Pregúntanos."),
    ],
    css_extra="""
.hero-palabra { line-height: 1.1; padding-top: .1em; }
.sec-title, .cta-final h2 { line-height: 1.04; }
.pie-marca em { color: var(--bg); }
""",
)
