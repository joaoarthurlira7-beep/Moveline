export default function OutroSections() {
  return (
    <>
      {/* Team Section */}
      <section className="team-section" id="especialistas">
        <div className="team-subtitle">POR TRÁS DA MARCA</div>
        <h2 className="team-title">A Equipe Ovelin</h2>

        <div className="team-grid">
          <div className="team-card">
            <div className="team-image-container">
              <img src="/assets/images/team/ana-clara.jpeg" alt="Ana Clara Ferreira" />
            </div>
            <h3 className="team-name">Ana Clara Ferreira</h3>
            <div className="team-role">FUNDADORA & CEO</div>
            <p className="team-desc">A mente criativa por trás da Ovelin. Ana Clara une design e alta performance.</p>
          </div>
          <div className="team-card">
            <div className="team-image-container">
              <img src="/assets/images/team/joao-arthur.jpeg" alt="João Arthur" />
            </div>
            <h3 className="team-name">João Arthur</h3>
            <div className="team-role">HEAD DE MARKETING</div>
            <p className="team-desc">O estrategista que conecta a nossa essência ao mundo.</p>
          </div>
          <div className="team-card">
            <div className="team-image-container">
              <img src="/assets/images/team/victor-rocha.jpeg" alt="Victor Rocha" />
            </div>
            <h3 className="team-name">Victor Rocha</h3>
            <div className="team-role">GERENTE DE OPERAÇÕES</div>
            <p className="team-desc">A engrenagem do nosso padrão de excelência.</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section" id="faq">
        <div className="faq-subtitle">TIRE SUAS DÚVIDAS</div>
        <h2 className="faq-title">Perguntas Frequentes</h2>

        <div className="faq-container">
          <div className="faq-item">
            <button className="faq-question">
              Os tecidos ficam transparentes durante o treino?
              <i className="fa-solid fa-chevron-down faq-icon"></i>
            </button>
            <div className="faq-answer">
              <p>Não! Nossas peças contam com tecnologia blackout e modelagem pensada para oferecer zero transparência, garantindo total segurança até nos agachamentos mais profundos.</p>
            </div>
          </div>

          <div className="faq-item">
            <button className="faq-question">
              Como funciona a política de trocas e devoluções?
              <i className="fa-solid fa-chevron-down faq-icon"></i>
            </button>
            <div className="faq-answer">
              <p>A primeira troca é grátis! Você tem até 7 dias após o recebimento para solicitar a troca ou devolução da sua peça, desde que esteja com a etiqueta e sem marcas de uso.</p>
            </div>
          </div>

          <div className="faq-item">
            <button className="faq-question">
              As roupas possuem proteção UV?
              <i className="fa-solid fa-chevron-down faq-icon"></i>
            </button>
            <div className="faq-answer">
              <p>Sim! Trabalhamos com tecidos tecnológicos que oferecem proteção UV50+, perfeitos tanto para treinos indoor quanto para atividades ao ar livre.</p>
            </div>
          </div>

          <div className="faq-item">
            <button className="faq-question">
              Qual tamanho devo escolher?
              <i className="fa-solid fa-chevron-down faq-icon"></i>
            </button>
            <div className="faq-answer">
              <p>Nossas peças possuem modelagem anatômica. Recomendamos acessar nosso Guia de Medidas na página de cada produto para encontrar o tamanho perfeito para o seu corpo.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
