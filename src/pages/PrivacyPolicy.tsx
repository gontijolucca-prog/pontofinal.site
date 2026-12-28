import { Link } from 'react-router-dom';

export default function PrivacyPolicy() {
  return (
    <main className="pf-legal">
      <div className="pf-wrap">
        <article className="pf-legal-card">
          <h1>Política de Privacidade</h1>

          <h2>1. Recolha de Informação</h2>
          <p>A sua privacidade é importante para nós. A Pontofinal.site recolhe informações pessoais apenas quando estritamente necessário para lhe fornecer um serviço, de forma justa e legal, com o seu conhecimento e consentimento. Explicamos sempre o motivo da recolha e como será utilizada a sua informação (ex: através de formulários de contacto e briefing).</p>

          <h2>2. Uso de Dados Pessoais</h2>
          <p>Os dados recolhidos (como nome, email, telefone e informação da empresa) são utilizados exclusivamente para fins de comunicação, faturação e execução do serviço de criação de websites. Não partilhamos as suas informações de identificação pessoal de forma pública ou com terceiros, exceto quando exigido por lei ou quando entidades parceiras processam serviços diretos (ex: Stripe para pagamentos seguros).</p>

          <h2>3. Proteção e Retenção de Dados</h2>
          <p>Apenas retemos as informações recolhidas pelo tempo necessário para prestar o serviço solicitado. Os dados armazenados são protegidos com medidas comercialmente aceitáveis para evitar perdas, roubos, acesso não autorizado, divulgação, cópia, uso ou modificação, mantendo as mais altas práticas de segurança digital.</p>

          <h2>4. Política de Cookies</h2>
          <p>O nosso site utiliza cookies estritamente necessários para compreender a forma como os utilizadores interagem com o nosso website e melhorar a experiência de navegação e desempenho. Pode configurar o seu browser para recusar todos os cookies, no entanto, isso poderá afetar o funcionamento de certas áreas da plataforma.</p>

          <h2>5. Direitos do Utilizador</h2>
          <p>É livre de recusar a nossa solicitação de informações pessoais, ciente de que tal poderá inviabilizar a prestação de determinados serviços. Tem ainda o direito completo e transparente de aceder, corrigir ou solicitar a eliminação dos seus dados a qualquer momento, bastando para isso contactar a nossa equipa.</p>

          <h2>6. Contacto</h2>
          <p>Se tiver alguma dúvida sobre como lidamos com os dados e informações pessoais do utilizador, por favor, entre em contacto connosco através do email geral@pontofinal.site.</p>

          <div className="pf-legal-back">
            <Link to="/" className="pf-btn pf-btn-dark">
              Voltar ao início
            </Link>
          </div>
        </article>
      </div>
    </main>
  );
}
