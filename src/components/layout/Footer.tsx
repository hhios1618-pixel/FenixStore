"use client";

import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Mail,
  Phone,
  MapPin,
  CreditCard,
  Shield,
  Truck,
  Clock,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const BRAND_YELLOW = "#FFCC32"; // amarillo exacto del logo
  const BRAND_BLUE = "#1E3A8A"; // azul institucional
  const BRAND_BLUE_LIGHT = "#2F4FA5"; // variante más clara para detalles

  const footerSections = [
    {
      title: "Compañía",
      links: [
        "Sobre Nosotros",
        "Nuestro Equipo",
        "Carreras",
        "Noticias",
        "Inversionistas",
        "Sostenibilidad",
      ],
    },
    {
      title: "Ayuda",
      links: [
        "Centro de Ayuda",
        "Cómo Comprar",
        "Métodos de Pago",
        "Envíos y Entregas",
        "Devoluciones",
        "Garantías",
      ],
    },
    {
      title: "Categorías",
      links: [
        "Electrónicos",
        "Moda y Ropa",
        "Hogar y Jardín",
        "Deportes",
        "Libros",
        "Belleza",
      ],
    },
    {
      title: "Mi Cuenta",
      links: [
        "Iniciar Sesión",
        "Registrarse",
        "Mis Pedidos",
        "Lista de Deseos",
        "Seguimiento",
        "Configuración",
      ],
    },
  ];

  const paymentMethods = ["💳", "🏦", "💰", "📱", "🔒"];

  const socialLinks = [
    { icon: <Facebook className="h-5 w-5" />, name: "Facebook", href: "#" },
    { icon: <Twitter className="h-5 w-5" />, name: "Twitter", href: "#" },
    { icon: <Instagram className="h-5 w-5" />, name: "Instagram", href: "#" },
    { icon: <Youtube className="h-5 w-5" />, name: "YouTube", href: "#" },
  ];

  const features = [
    {
      icon: <Truck className="h-6 w-6" />,
      title: "Envío Gratis",
      description: "En compras +$50",
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Compra Segura",
      description: "100% Protegida",
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Soporte 24/7",
      description: "Siempre disponible",
    },
    {
      icon: <CreditCard className="h-6 w-6" />,
      title: "Pago Fácil",
      description: "Múltiples métodos",
    },
  ];

  return (
    <footer style={{ backgroundColor: BRAND_YELLOW }}>
      {/* Features Bar */}
      <div className="py-8" style={{ backgroundColor: BRAND_YELLOW }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="flex-shrink-0 text-blue-900">{feature.icon}</div>
                <div>
                  <h4
                    className="text-sm font-semibold"
                    style={{ color: BRAND_BLUE }}
                  >
                    {feature.title}
                  </h4>
                  <p
                    className="text-xs"
                    style={{ color: BRAND_BLUE_LIGHT }}
                  >
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div style={{ backgroundColor: BRAND_BLUE }} className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="mb-4 text-2xl font-bold text-white">
            ¡Suscríbete y obtén ofertas exclusivas!
          </h3>
          <p className="mx-auto mb-6 max-w-2xl text-blue-100">
            Recibe las mejores ofertas, nuevos productos y descuentos
            especiales directamente en tu email
          </p>
          <div className="mx-auto flex max-w-md flex-col gap-4 sm:flex-row">
            <input
              type="email"
              placeholder="Tu email aquí..."
              className="flex-1 rounded-lg px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <button
              className="rounded-lg bg-yellow-400 px-6 py-3 font-semibold text-blue-900 transition-colors hover:bg-yellow-300"
              style={{ backgroundColor: BRAND_YELLOW }}
            >
              Suscribirse
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="py-12" style={{ backgroundColor: BRAND_YELLOW }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-6">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="mb-4 flex items-center">
                <img
                  src="/LogoFenix.png"
                  alt="Fénix Store"
                  className="h-20 w-auto"
                />
              </div>
              <p
                className="mb-6 leading-relaxed"
                style={{ color: BRAND_BLUE_LIGHT }}
              >
                Tu marketplace de confianza con los mejores productos, precios
                competitivos y servicio excepcional. Más de 10 años conectando
                compradores y vendedores.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5" style={{ color: BRAND_BLUE }} />
                  <span style={{ color: BRAND_BLUE_LIGHT }}>
                    123 Commerce St, Ciudad, País
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5" style={{ color: BRAND_BLUE }} />
                  <span style={{ color: BRAND_BLUE_LIGHT }}>
                    +1 (555) 123-4567
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5" style={{ color: BRAND_BLUE }} />
                  <span style={{ color: BRAND_BLUE_LIGHT }}>
                    info@fenixstore.com
                  </span>
                </div>
              </div>
            </div>

            {/* Footer Links */}
            {footerSections.map((section, index) => (
              <div key={index}>
                <h4
                  className="mb-4 text-lg font-semibold"
                  style={{ color: BRAND_BLUE }}
                >
                  {section.title}
                </h4>
                <ul className="space-y-2">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href="#"
                        className="transition-colors duration-300 hover:underline"
                        style={{ color: BRAND_BLUE_LIGHT }}
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div
        className="border-t py-8"
        style={{ borderColor: BRAND_BLUE_LIGHT, backgroundColor: BRAND_YELLOW }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0">
            {/* Copyright */}
            <div style={{ color: BRAND_BLUE_LIGHT }} className="text-sm">
              © {currentYear} Fénix Store. Todos los derechos reservados.
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              <span style={{ color: BRAND_BLUE_LIGHT }} className="text-sm">
                Síguenos:
              </span>
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="transition-colors duration-300 hover:opacity-80"
                  style={{ color: BRAND_BLUE }}
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>

            {/* Payment Methods */}
            <div className="flex items-center space-x-2">
              <span style={{ color: BRAND_BLUE_LIGHT }} className="text-sm">
                Aceptamos:
              </span>
              {paymentMethods.map((method, index) => (
                <span key={index} className="text-xl">
                  {method}
                </span>
              ))}
            </div>
          </div>

          {/* Legal Links */}
          <div
            className="mt-6 flex flex-wrap justify-center space-x-6 border-t pt-6 text-sm"
            style={{ borderColor: BRAND_BLUE_LIGHT, color: BRAND_BLUE_LIGHT }}
          >
            <a href="#" className="hover:underline">
              Términos de Servicio
            </a>
            <a href="#" className="hover:underline">
              Política de Privacidad
            </a>
            <a href="#" className="hover:underline">
              Política de Cookies
            </a>
            <a href="#" className="hover:underline">
              Política de Devoluciones
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
