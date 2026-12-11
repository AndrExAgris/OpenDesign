package io.github.andrexagris.opendesign

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.IntrinsicSize
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp

/*
 * 1.3: cartões de atalho (categorias, grupos, jogos, ferramentas), vindos do Minijogos, do Assistente de Tabuleiro
 * (AtQuadroIcone, AtCartaoGrade, AtGrade2) e do Ferramentas (FtQuadroIcone, FtCartaoGrade, FtGrade2, FtAtalho).
 * A cor de cada categoria é uma das dez famílias (OdTema.cores.familias[OdCor.X.ordinal].cor): é identidade da
 * categoria, a única exceção à regra de usar só primária e secundária. Duas variantes; o padrão está em decisão.
 */

/** Estilo do cartão de atalho. */
enum class OdEstiloAtalho {
    /** Minijogos: quadrado, fundo inteiro na cor em tom suave (18% sobre a superfície), ícone na cor forte, só o nome. */
    Suave,
    /** Assistente e Ferramentas: cartão neutro com o quadro grafite do ícone, nome e descrição. */
    Quadro,
}

/** Cor da família [cor] no tema atual, para usar como cor de categoria. */
@Composable
fun odCorCategoria(cor: OdCor): Color = OdTema.cores.familias[cor.ordinal].cor

/**
 * Quadro do ícone: base grafite (a mesma nos dois modos) com 12% da cor, ícone na cor clareada, um fio de luz em cima e
 * sombra leve. Nunca usa o "fundo" da família (com o laranja vira marrom).
 */
@Composable
fun OdQuadroIcone(icone: ImageVector, cor: Color, tamanho: Dp, modifier: Modifier = Modifier) {
    val c = OdTema.cores
    val forma = RoundedCornerShape(tamanho * 0.26f)
    Box(
        modifier.size(tamanho).shadow(3.dp, forma).clip(forma)
            .background(lerp(c.quadroIcone, cor, 0.12f))
            .drawWithContent {
                drawContent()
                drawLine(Color.White.copy(alpha = 0.14f), Offset(0f, 0.5f), Offset(size.width, 0.5f), strokeWidth = 1.dp.toPx())
            },
        contentAlignment = Alignment.Center,
    ) {
        Icon(icone, null, Modifier.size(tamanho * 0.48f), tint = lerp(cor, Color.White, 0.22f))
    }
}

/**
 * Cartão de atalho. [texto] só aparece no estilo Quadro. [indisponivel]: apagado, com a etiqueta "Indisponível"
 * (estado nunca só por cor), e continua tocável para explicar o motivo. [canto]: botão no canto de cima à direita
 * (favorito) ou um ícone (pessoas, nos jogos para mais de um).
 */
@Composable
fun OdCartaoAtalho(
    icone: ImageVector,
    cor: Color,
    nome: String,
    aoClicar: () -> Unit,
    modifier: Modifier = Modifier,
    texto: String? = null,
    estilo: OdEstiloAtalho = OdEstiloAtalho.Suave,
    indisponivel: Boolean = false,
    canto: (@Composable () -> Unit)? = null,
) {
    val c = OdTema.cores
    val forma = RoundedCornerShape(OdRaios.painel)
    val suave = estilo == OdEstiloAtalho.Suave
    val fundo = if (suave) lerp(c.superficie, cor, 0.18f) else c.superficie
    val luz = if (c.claro) Color.Transparent else c.vidroBorda.copy(alpha = c.vidroBorda.alpha * 0.6f)
    Box(
        modifier.then(if (suave) Modifier.aspectRatio(1f) else Modifier.fillMaxHeight())
            .shadow(if (suave) 1.dp else 2.dp, forma).clip(forma).background(fundo)
            .drawWithContent {
                drawContent()
                if (!suave) drawLine(luz, Offset(0f, 0.5f), Offset(size.width, 0.5f), strokeWidth = 1.dp.toPx())
            }
            .clickable(role = Role.Button, onClick = aoClicar)
            .semantics(mergeDescendants = true) {
                contentDescription = listOfNotNull(nome, texto?.takeIf { !suave }).joinToString(". ")
                if (indisponivel) stateDescription = "Indisponível"
            },
        contentAlignment = Alignment.Center,
    ) {
        Column(
            Modifier.fillMaxWidth().alpha(if (indisponivel) 0.55f else 1f)
                .padding(horizontal = if (suave) 6.dp else OdEspacos.e2, vertical = if (suave) OdEspacos.e2 else OdEspacos.e3),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(4.dp, if (suave) Alignment.CenterVertically else Alignment.Top),
        ) {
            if (suave) {
                Icon(icone, null, Modifier.fillMaxWidth(0.36f).aspectRatio(1f), tint = lerp(cor, c.texto, 0.18f))
                Text(nome, style = OdTema.tipografia.uiMedio, color = c.texto, textAlign = TextAlign.Center, maxLines = 2, overflow = TextOverflow.Ellipsis)
            } else {
                OdQuadroIcone(icone, cor, 64.dp, Modifier.padding(bottom = 6.dp))
                Text(nome, style = OdTema.tipografia.uiSubtitulo, color = c.texto, textAlign = TextAlign.Center, maxLines = 2, overflow = TextOverflow.Ellipsis)
                if (!texto.isNullOrBlank()) {
                    Text(texto, style = OdTema.tipografia.uiPequeno, color = c.texto2, textAlign = TextAlign.Center, maxLines = 3, overflow = TextOverflow.Ellipsis)
                }
            }
        }
        if (indisponivel) Box(Modifier.align(Alignment.TopStart).padding(OdEspacos.e2)) { OdChipEstado(OdTipoChip.Indisponivel) }
        if (canto != null) Box(Modifier.align(Alignment.TopEnd)) { canto() }
    }
}

/** Grade de cartões com [colunas] por linha (3 no estilo Suave, 2 no Quadro) e a mesma altura em cada linha. */
@Composable
fun <T> OdGradeAtalhos(itens: List<T>, modifier: Modifier = Modifier, colunas: Int = 3, cartao: @Composable (T, Modifier) -> Unit) {
    val espaco = if (colunas >= 3) OdEspacos.e2 + 2.dp else OdEspacos.e3
    Column(modifier, verticalArrangement = Arrangement.spacedBy(espaco)) {
        itens.chunked(colunas).forEach { linha ->
            Row(Modifier.fillMaxWidth().height(IntrinsicSize.Max), horizontalArrangement = Arrangement.spacedBy(espaco)) {
                linha.forEach { cartao(it, Modifier.weight(1f)) }
                repeat(colunas - linha.size) { Box(Modifier.weight(1f)) }
            }
        }
    }
}

/** Atalho pequeno (usadas por último, favoritas): quadro do ícone e o nome em duas linhas embaixo. Quatro por linha. */
@Composable
fun OdAtalho(icone: ImageVector, cor: Color, nome: String, aoClicar: () -> Unit, modifier: Modifier = Modifier, tamanho: Dp = 56.dp) {
    Column(
        modifier.clip(RoundedCornerShape(OdRaios.painel)).clickable(role = Role.Button, onClick = aoClicar)
            .semantics(mergeDescendants = true) { contentDescription = "Abrir $nome" }
            .padding(vertical = OdEspacos.e2, horizontal = 2.dp),
        horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.spacedBy(6.dp),
    ) {
        OdQuadroIcone(icone, cor, tamanho)
        Text(nome, style = OdTema.tipografia.uiPequeno, color = OdTema.cores.texto, textAlign = TextAlign.Center, minLines = 2, maxLines = 2, overflow = TextOverflow.Ellipsis)
    }
}
