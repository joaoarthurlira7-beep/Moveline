'use client';

import { useState, useEffect, useRef } from 'react';

export default function LiveChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Olá! Sou a Ove, assistente virtual da Ovelin. 🌸 Como posso te ajudar hoje?',
      time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Set global toggle function for Header menu integration
  useEffect(() => {
    window.toggleOvelinChat = () => {
      setIsOpen(prev => !prev);
    };
    return () => {
      delete window.toggleOvelinChat;
    };
  }, []);

  // Scroll to bottom when messages list updates
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const addMessage = (sender, text, senderName = 'Ove') => {
    setMessages(prev => [
      ...prev,
      {
        id: Math.random().toString(),
        sender,
        senderName,
        text,
        time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  const handleSend = (textToSend = inputVal) => {
    if (!textToSend.trim()) return;

    // 1. User Message
    addMessage('user', textToSend);
    setInputVal('');

    // 2. Automated Responses
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const query = textToSend.toLowerCase();

      // Automation Rules
      if (query.includes('rastrear') || query.includes('pedido') || query.includes('status')) {
        if (query.includes('f42b1146') || query.includes('#f42b1146')) {
          addMessage('bot', 'Localizei o seu pedido! 🎉 O status atual do pedido **#F42B1146** é **PENDENTE** (Aguardando envio). O pagamento via PIX foi confirmado com sucesso e nossa expedição já está preparando sua embalagem premium!');
        } else if (query.includes('f74fed03') || query.includes('#f74fed03')) {
          addMessage('bot', 'Localizei o seu pedido! 🚚 O status atual do pedido **#F74FED03** é **ENVIADO** (Em trânsito). Ele já está sob responsabilidade da transportadora a caminho de Porto Alegre/RS. O prazo estimado de entrega é de 2 a 4 dias úteis.');
        } else {
          addMessage('bot', 'Claro! Para que eu possa localizar o seu pedido, por favor digite o número exato do pedido (exemplo: **#F42B1146** ou **#F74FED03**) para realizarmos a busca no banco de dados.');
        }
      } else if (query.includes('atendente') || query.includes('humano') || query.includes('falar com') || query.includes('conversar')) {
        addMessage('bot', 'Entendido! Estou transferindo este atendimento para um atendente de plantão. Aguarde apenas um momento enquanto conecto... ⏳');
        
        setIsTyping(true);
        setTimeout(() => {
          setIsTyping(false);
          addMessage('bot', 'Olá! Sou a Juliana, especialista de suporte Ovelin. 🙋‍♀️ Como posso te ajudar pessoalmente hoje?', 'Juliana');
        }, 3500);
      } else if (query.includes('tabela') || query.includes('medida') || query.includes('tamanho') || query.includes('tamanhos')) {
        addMessage('bot', 'Nossa Tabela de Medidas Ovelin é a seguinte:\n\n📏 **Tamanho PP (34):** Busto 80-84cm | Cintura 60-64cm | Quadril 88-92cm\n📏 **Tamanho P (36-38):** Busto 84-90cm | Cintura 64-70cm | Quadril 92-98cm\n📏 **Tamanho M (40-42):** Busto 90-96cm | Cintura 70-76cm | Quadril 98-104cm\n📏 **Tamanho G (44):** Busto 96-102cm | Cintura 76-82cm | Quadril 104-110cm\n📏 **Tamanho GG (46-48):** Busto 102-108cm | Cintura 82-88cm | Quadril 110-116cm\n\nLembrando que todos os nossos conjuntos possuem alta elasticidade e compressão premium!');
      } else if (query.includes('troca') || query.includes('devolução') || query.includes('devolver') || query.includes('trocar')) {
        addMessage('bot', 'Oferecemos **primeira troca grátis** em até 7 dias corridos após o recebimento! 🔄\n\nPara solicitar, basta responder a este chat com o e-mail cadastrado ou enviar um e-mail para **contato@ovelin.com.br** com fotos do conjunto e das etiquetas originais fixadas.');
      } else {
        addMessage('bot', 'Obrigada pela mensagem! Já salvei seu chamado em nossa fila de atendimento rápido. Se preferir suporte imediato via telefone ou e-mail, pode nos acionar no **WhatsApp (51) 99999-8888** ou **contato@ovelin.com.br**!');
      }
    }, 1200);
  };

  const handleQuickOption = (optionText) => {
    handleSend(optionText);
  };

  return (
    <>
      {/* Floating Chat Bubble removed by user request - leaving only WhatsApp as floating button. Chat window is still triggered via mobile drawer menu link. */}

      {/* Floating Chat Box Window */}
      {isOpen && (
        <div style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          width: '380px',
          height: '520px',
          borderRadius: '24px',
          background: 'rgba(255, 255, 255, 0.85)',
          backdropFilter: 'blur(20px)',
          boxShadow: '0 20px 50px rgba(30, 0, 36, 0.15)',
          border: '1px solid rgba(255, 255, 255, 0.4)',
          display: 'flex',
          flexDirection: 'column',
          zIndex: 9999,
          fontFamily: "'Poppins', sans-serif",
          overflow: 'hidden',
          animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        }}>
          {/* Inject inline keyframes animation */}
          <style dangerouslySetInnerHTML={{__html: `
            @keyframes slideUp {
              from { transform: translateY(40px) scale(0.95); opacity: 0; }
              to { transform: translateY(0) scale(1); opacity: 1; }
            }
          `}} />

          {/* Header */}
          <div style={{
            background: 'linear-gradient(135deg, #1E0024 0%, #2A0033 100%)',
            padding: '20px 24px',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ position: 'relative' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #C5A880 0%, #A3845B 100%)',
                  color: '#1E0024',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontFamily: "'Comfortaa', sans-serif",
                }}>
                  O
                </div>
                <span style={{
                  position: 'absolute',
                  bottom: '0',
                  right: '0',
                  width: '10px',
                  height: '10px',
                  background: '#25D366',
                  borderRadius: '50%',
                  border: '2px solid #1E0024',
                }}></span>
              </div>
              <div>
                <h3 style={{
                  fontFamily: "'Comfortaa', sans-serif",
                  fontSize: '0.98rem',
                  fontWeight: 700,
                  margin: 0,
                  letterSpacing: '-0.3px',
                }}>
                  Suporte Ovelin
                </h3>
                <span style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.6)' }}>
                  Online • Autoatendimento
                </span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              style={{
                background: 'none',
                border: 'none',
                color: '#fff',
                cursor: 'pointer',
                fontSize: '1.2rem',
                opacity: 0.7,
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={(e) => e.target.style.opacity = 1}
              onMouseLeave={(e) => e.target.style.opacity = 0.7}
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>

          {/* Messages Area */}
          <div style={{
            flex: 1,
            padding: '20px 24px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            background: 'rgba(249, 249, 245, 0.6)',
          }}>
            {messages.map((msg) => (
              <div 
                key={msg.id}
                style={{
                  alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '80%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                }}
              >
                {msg.sender === 'bot' && (
                  <span style={{ fontSize: '0.7rem', color: '#888', fontWeight: 600, marginBottom: '4px', marginLeft: '4px' }}>
                    {msg.senderName || 'Ove'}
                  </span>
                )}
                <div style={{
                  background: msg.sender === 'user' ? '#1E0024' : '#fff',
                  color: msg.sender === 'user' ? '#fff' : '#333',
                  padding: '12px 16px',
                  borderRadius: msg.sender === 'user' ? '18px 18px 2px 18px' : '18px 18px 18px 2px',
                  fontSize: '0.85rem',
                  lineHeight: '1.45',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.02)',
                  border: msg.sender === 'user' ? 'none' : '1px solid rgba(0,0,0,0.04)',
                  whiteSpace: 'pre-wrap',
                }}>
                  {msg.text}
                </div>
                <span style={{ fontSize: '0.65rem', color: '#aaa', marginTop: '4px', marginRight: '4px' }}>
                  {msg.time}
                </span>
              </div>
            ))}

            {/* Simulated Typing Indicator */}
            {isTyping && (
              <div style={{ alignSelf: 'flex-start', display: 'flex', gap: '4px', padding: '12px 18px', background: '#fff', borderRadius: '18px', boxShadow: '0 4px 10px rgba(0,0,0,0.02)', border: '1px solid rgba(0,0,0,0.04)' }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#bbb', animation: 'typing 1s infinite alternate' }}></span>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#bbb', animation: 'typing 1s infinite alternate 0.2s' }}></span>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#bbb', animation: 'typing 1s infinite alternate 0.4s' }}></span>
                <style dangerouslySetInnerHTML={{__html: `
                  @keyframes typing { from { transform: translateY(0); } to { transform: translateY(-5px); } }
                `}} />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick reply Option Bubbles */}
          <div style={{
            padding: '12px 20px',
            background: 'rgba(255,255,255,0.9)',
            borderTop: '1px solid rgba(0,0,0,0.05)',
            display: 'flex',
            gap: '8px',
            overflowX: 'auto',
            flexShrink: 0,
            scrollbarWidth: 'none',
          }}>
            <button 
              onClick={() => handleQuickOption('📦 Rastrear pedido')}
              style={{ padding: '6px 14px', borderRadius: '20px', border: '1px solid #1E0024', background: 'none', color: '#1E0024', fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.2s' }}
            >
              📦 Rastrear pedido
            </button>
            <button 
              onClick={() => handleQuickOption('📏 Tabela de medidas')}
              style={{ padding: '6px 14px', borderRadius: '20px', border: '1px solid #1E0024', background: 'none', color: '#1E0024', fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.2s' }}
            >
              📏 Tabela de medidas
            </button>
            <button 
              onClick={() => handleQuickOption('🔄 Trocas')}
              style={{ padding: '6px 14px', borderRadius: '20px', border: '1px solid #1E0024', background: 'none', color: '#1E0024', fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.2s' }}
            >
              🔄 Trocas
            </button>
            <button 
              onClick={() => handleQuickOption('💬 Falar com atendente')}
              style={{ padding: '6px 14px', borderRadius: '20px', border: '1px solid #FF0080', background: 'none', color: '#FF0080', fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.2s' }}
            >
              💬 Falar com atendente
            </button>
          </div>

          {/* Form Input Footer */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            style={{
              padding: '16px 20px',
              background: '#fff',
              borderTop: '1px solid rgba(0,0,0,0.05)',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <input 
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Digite sua mensagem..."
              style={{
                flex: 1,
                padding: '12px 18px',
                borderRadius: '30px',
                border: '1px solid rgba(0,0,0,0.08)',
                fontSize: '0.85rem',
                outline: 'none',
                background: '#F9F9F5',
                transition: 'border 0.2s',
              }}
              onFocus={(e) => e.target.style.borderColor = '#1E0024'}
              onBlur={(e) => e.target.style.borderColor = 'rgba(0,0,0,0.08)'}
            />
            <button 
              type="submit"
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                background: '#1E0024',
                color: '#fff',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 10px rgba(30,0,36,0.15)',
              }}
            >
              <i className="fa-solid fa-paper-plane" style={{ fontSize: '0.9rem' }}></i>
            </button>
          </form>
        </div>
      )}
    </>
  );
}
