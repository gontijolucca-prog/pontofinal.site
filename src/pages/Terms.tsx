import { Link } from 'react-router-dom';

export default function Terms() {
  return (
    <main className="pf-legal">
      <div className="pf-wrap">
        <article className="pf-legal-card">
          <h1>Termos e Condições</h1>

          <h2>1. Aceitação dos Termos</h2>
          <p>Ao aceder ao site da Pontofinal.site, o utilizador concorda em cumprir estes termos de serviço, todas as leis e regulamentos aplicáveis. Se não concordar com algum destes termos, está proibido de usar ou aceder a este site.</p>

          <h2>2. Serviços de Subscrição (Website as a Service)</h2>
          <p>A Pontofinal.site fornece serviços de criação, alojamento e manutenção de websites mediante um modelo de subscrição mensal, que requer o pagamento de uma taxa de setup inicial. A propriedade do código fonte, domínio (caso não fornecido pelo cliente) e design criado pela Pontofinal.site pertence à Pontofinal.site até que as condições contratuais de cedência (se aplicáveis) sejam cumpridas ou acordadas entre as partes.</p>

          <h2>3. Pagamentos e Cancelamentos</h2>
          <p>Os pagamentos mensais são devidos de acordo com o plano escolhido pelo cliente. O serviço pode ser cancelado a qualquer momento, sem penalização, desde que o aviso de cancelamento seja feito com pelo menos 15 dias de antecedência em relação ao próximo ciclo de faturação. O cancelamento implica a suspensão do website e dos serviços associados e a indisponibilidade do acesso ao mesmo na internet.</p>

          <h2>4. Prazos e Entregas</h2>
          <p>O prazo estimado de 5 dias úteis para a primeira entrega inicia-se apenas após o pagamento da Taxa de Ativação e a receção do Formulário de Briefing devidamente preenchido. Atrasos no fornecimento de informações ou feedback por parte do cliente eximem a Pontofinal.site do cumprimento do prazo inicial.</p>

          <h2>5. Isenção de Responsabilidade</h2>
          <p>A Pontofinal.site não garante resultados específicos e mensuráveis de tráfego, vendas ou ranking nos motores de busca (Google). Aplicamos as melhores práticas de SEO e Design, mas a performance de negócio depende de múltiplas variáveis fora do nosso controlo.</p>

          <h2>6. Alterações aos Termos</h2>
          <p>A Pontofinal.site poderá rever estes termos de serviço a qualquer momento, sem aviso prévio. Ao usar este site, o cliente concorda em ficar vinculado à versão atual destes termos de serviço.</p>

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
