               <strong>Autor:</strong> {livro.autor}
                </p>
                <p>
                  <strong>Temas:</strong> {livro.temas}
                </p>
                <p>
                  <strong>Apresentação:</strong> {livro.resumo}
                </p>
                <p>
                  <strong>Problema norteador:</strong> {livro.problema}
                </p>
              </Expander>
            ))}
          </section>
        )}

        {activeTab === 'reflexao' && (
          <section role="tabpanel">
            <h2 className="st-header">Diário de reflexão filosófica</h2>
            <p>
              Escolha uma obra da biblioteca e desenvolva uma reflexão a partir
              de sua leitura.
            </p>

            <label htmlFor="select_obra" className="st-field-label">
              Selecione a obra:
            </label>
            <select
              id="select_obra"
              className="st-select"
              disabled={enviando}
              value={obraEscolhida}
              onChange={(e) => setObraEscolhida(e.target.value)}
            >
              {livros.map((livro) => (
                <option key={livro.titulo} value={livro.titulo}>
                  {livro.titulo}
                </option>
              ))}
            </select>

            <div className="st-alert st-alert-info">
              {livroEscolhido.problema}
            </div>

            <label htmlFor="texto_reflexao" className="st-field-label">
              Escreva sua reflexão:
            </label>
            <textarea
              id="texto_reflexao"
              className="st-textarea"
              placeholder="Apresente sua ideia, desenvolva argumentos e relacione sua resposta à leitura."
              maxLength={4000}
              disabled={enviando}
              value={reflexao}
              onChange={(e) => setReflexao(e.target.value)}
            />

            <p>Não inclua nome, turma, contatos ou outras informações pessoais. O envio é voluntário.</p>
            <label>
              <input type="checkbox" checked={consentimento} disabled={enviando}
                onChange={(e) => setConsentimento(e.target.checked)} />{' '}
              Concordo com o envio para avaliação e possível publicação pública sem identificação.
            </label>
            <div>
              <button type="button" className="st-button"
                disabled={enviando || !consentimento || !reflexao.trim()}
                onClick={handleEnviarReflexao}>
                {enviando ? 'Enviando...' : 'Enviar minha reflexão'}
              </button>
            </div>
            {mensagem && <div role="status" className={`st-alert ${erroEnvio ? 'st-alert-warning' : 'st-alert-success'}`}>{mensagem}</div>}
            {reflexao.trim() && (
              <button
                type="button"
                className="st-button"
                onClick={handleDownloadReflexao}
              >
                📥 Baixar minha reflexão
              </button>
            )}
          </section>
        )}

        <hr className="st-divider" />

        {activeTab === 'mural' && (
          <section role="tabpanel">
            <h2 className="st-header">Mural de reflexões filosóficas</h2>
            <p>Reflexões selecionadas para publicação, sem identificação dos estudantes.</p>
            {estadoMural && <p role="status">{estadoMural}</p>}
            {publicacoes.map((item) => (
              <Expander key={item.id} title={item.obra} defaultExpanded={true}>
                <p style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{item.reflexao}</p>
              </Expander>
            ))}
          </section>
        )}
        <h2 className="st-header">📂 Materiais digitais da biblioteca</h2>
        <p>Nenhum PDF disponível na pasta principal.</p>

        <hr className="st-divider" />

        <p className="st-caption">
          Filosofia em Rede | Biblioteca Filosófica Escolar | Da informação à
          investigação filosófica
        </p>
      </main>
      <OfflineIndicator />
    </>
  );
}

export default App;
