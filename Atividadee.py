access_status = ""
access_reasons = []

try:
    # Solicitar informações ao usuário
    idade = int(input("Informe a idade: "))
    cracha_str = input("Possui crachá? (responda com sim ou nao): ").lower()
    equipamento_protecao_str = input("Está usando equipamento de proteção? (responda com sim ou nao): ").lower()
    nivel_autorizacao = int(input("Informe o nível de autorização (valor inteiro de 1 a 5): "))

    # Converter respostas sim/nao para booleanos
    possui_cracha = True if cracha_str == 'sim' else False
    usando_equipamento_protecao = True if equipamento_protecao_str == 'sim' else False

    # 1. Verificar se a idade é válida (não pode ser negativa)
    if idade < 0:
        access_status = "ACESSO NEGADO"
        access_reasons.append("Idade inválida (não pode ser negativa).")
    # 2. Verificar se a idade está dentro do intervalo permitido
    elif not (18 <= idade <= 65):
        access_status = "ACESSO NEGADO"
        access_reasons.append("Idade fora do intervalo permitido (18 a 65 anos).")
    # 3. Verificar a posse do crachá
    elif not possui_cracha:
        access_status = "ACESSO NEGADO"
        access_reasons.append("Não possui crachá.")
    # 4. Verificar o uso de equipamento de proteção
    elif not usando_equipamento_protecao:
        access_status = "ACESSO NEGADO"
        access_reasons.append("Não está usando equipamento de proteção.")
    # 5. Verificar o nível de autorização
    elif not (3 <= nivel_autorizacao <= 5):
        access_status = "ACESSO NEGADO"
        access_reasons.append("Nível de autorização insuficiente (deve ser 3, 4 ou 5).")
    else:
        access_status = "ACESSO AUTORIZADO"

except ValueError:
    access_status = "ACESSO NEGADO"
    access_reasons.append("Entrada inválida. Por favor, insira valores numéricos para idade e nível de autorização, e 'sim' ou 'nao' para as outras perguntas.")
except Exception as e:
    access_status = "ACESSO NEGADO"
    access_reasons.append(f"Ocorreu um erro inesperado: {e}")

# Exibir o resultado final
print("\n--- Resultado da Verificação de Acesso ---")
print(access_status)
if access_reasons:
    print("Motivo(s):")
    for reason in access_reasons:
        print(f"- {reason}")