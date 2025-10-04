CREATE TABLE usuario (
    id_usuario SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    ci VARCHAR(20) NOT NULL,
    password TEXT NOT NULL,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    estado BOOLEAN DEFAULT TRUE,
    rol VARCHAR(50) NOT NULL
);

CREATE TABLE convocatoria (
    id_convocatoria SERIAL PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    descripcion TEXT,
    archivo VARCHAR(255), -- Ruta o nombre del archivo
    fecha_inicio DATE NOT NULL,
    fecha_fin DATE NOT NULL,
    estado BOOLEAN TRUE,
    id_usuario INT NOT NULL,
    FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario)
);

CREATE TABLE galeria (
    id_imagen SERIAL PRIMARY KEY,
    titulo VARCHAR(150),
    descripcion TEXT,
    ruta_imagen VARCHAR(255) NOT NULL,
    fecha_subida TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    id_usuario INT NOT NULL,
    FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario)
);

CREATE TABLE postulacion (
    id_postulacion SERIAL PRIMARY KEY,
    nombre_postulante VARCHAR(150) NOT NULL,
    celular_postulante VARCHAR(20) NOT NULL,
    email_postulante VARCHAR(200) NOT NULL,
    archivo VARCHAR(255),
    fecha_postulacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    id_convocatoria INT NOT NULL,
    FOREIGN KEY (id_convocatoria) 
        REFERENCES convocatoria(id_convocatoria)
        ON DELETE CASCADE
);

CREATE TABLE servicio (
    id_servicio SERIAL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    descripcion TEXT,
    precio NUMERIC(10,2),
    imagen VARCHAR(255),
    categoria VARCHAR(100),
    id_usuario INT NOT NULL,
    FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario)
);

CREATE TABLE contacto (
    id_contacto SERIAL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL,
    mensaje TEXT NOT NULL,
    fecha_envio TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE cotizacion (
    id_cotizacion SERIAL PRIMARY KEY,
    nombre_cliente VARCHAR(150) NOT NULL,
    telefono_cliente VARCHAR(20),
    procedencia_carga TEXT NOT NULL,
    fecha_cotizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ley_zinc NUMERIC(10,2) NOT NULL,
    ley_plomo NUMERIC(10,2) NULL,
    ley_plata NUMERIC(10,2) NULL,
    descripcion TEXT

);

CREATE TABLE ley (
    id_ley SERIAL PRIMARY KEY,
    nombre_ley VARCHAR(150) NOT NULL,
    valor_maximo INTEGER NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE cotizacion_minerales (
    id_cotizacion_minerales SERIAL PRIMARY KEY,
    mineral VARCHAR(100) NOT NULL,
    cotizacion NUMERIC(10,2) NOT NULL,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);