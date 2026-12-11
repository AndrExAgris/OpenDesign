// Exemplo de app de ferramentas com o Open Design (não faz parte da biblioteca; copie o que precisar).
package exemplo.ferramentas

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import io.github.andrexagris.opendesign.*
import kotlinx.coroutines.delay
import kotlin.math.cos
import kotlin.math.sin

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge() // o fundo vai atrás das barras do sistema; o OdTelaApp cuida das áreas seguras
        setContent {
            var prefs by rememberOdPreferencias()
            OpenDesignTema(prefs) { App(prefs) { prefs = it } }
        }
    }
}

@Composable
fun App(prefs: OdPreferencias, aoMudar: (OdPreferencias) -> Unit) {
    var aba by rememberSaveable { mutableStateOf("inicio") }
    val toasts = rememberOdToasts()
    val destinos = listOf(
        OdDestino("inicio", "Início", OdIcones.Inicio, OdIcones.InicioCheio),
        OdDestino("sensores", "Sensores", OdIcones.Medidor, OdIcones.MedidorCheio),
        OdDestino("rede", "Rede", OdIcones.Wifi, contador = 3),
        OdDestino("bateria", "Bateria", OdIcones.Bateria, OdIcones.BateriaCheio, contador = 0),
        OdDestino("mais", "Mais", OdIcones.Mais, OdIcones.MaisCheio),
    )
    val barra = @Composable { OdBarraInferior(destinos, aba, { aba = it }) }
    when (aba) {
        "mais" -> OdTelaConfiguracoes(prefs, aoMudar, versao = "1.0.0", toasts = toasts, barraInferior = barra) {
            var telaLigada by rememberSaveable { mutableStateOf(true) }
            OdGrupoConfig("Medição") {
                OdLinhaInterruptor("Manter tela ligada", telaLigada, { telaLigada = it }, "Durante medições e leituras ao vivo")
                OdLinhaInterruptor("Barômetro", false, {}, "Este aparelho não tem sensor de pressão", habilitado = false)
            }
        }
        else -> OdTelaApp("Início", toasts = toasts, barraInferior = barra) { padding ->
            Inicio(Modifier.padding(padding), toasts)
        }
    }
}

@Composable
fun Inicio(modifier: Modifier, toasts: OdToasts) {
    // Dados simulados; num app real, venha do SensorManager com uma frequência fixa.
    val x = remember { mutableStateListOf<Float>() }
    val y = remember { mutableStateListOf<Float>() }
    val z = remember { mutableStateListOf<Float>() }
    var t by remember { mutableStateOf(0) }
    LaunchedEffect(Unit) {
        while (true) {
            t++
            x += sin(t / 9f) * 3f; y += cos(t / 13f) * 2.2f; z += 5.4f + sin(t / 5f) * 1.2f
            listOf(x, y, z).forEach { if (it.size > 100) it.removeAt(0) }
            delay(100)
        }
    }
    var cents by remember { mutableStateOf(0f) }
    LaunchedEffect(t) { cents = sin(t / 22f) * 18f }
    Column(modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(vertical = OdEspacos.e4)) {
        OdGrade {
            celula(compacta = 2, expandida = 3) {
                OdCartaoLeitura("Bateria", odFormatar(84.0, 0, largura = 3), unidade = "%", largura = 3, icone = OdIcones.Bateria,
                    detalhe = "Carregando, 12 W", chip = { OdChipEstado(OdTipoChip.Medindo) })
            }
            celula(compacta = 2, expandida = 3) {
                OdCartaoLeitura("Download", odFormatar(42.8, 1, largura = 5), unidade = "Mb/s", largura = 5, icone = OdIcones.Wifi, detalhe = "Wi-Fi 5 GHz")
            }
            celula(compacta = 2, expandida = 3) {
                OdCartaoLeitura("Pressão", "Indisponível", desabilitado = true, icone = OdIcones.Medidor, detalhe = "Sem barômetro")
            }
            celula {
                OdGraficoTempoReal(listOf(odSerieX(x.toList()), odSerieY(y.toList()), odSerieZ(z.toList())), -10f, 10f, unidade = "m/s²")
            }
            celula {
                val dentro = kotlin.math.abs(cents) <= 5f
                OdInstrumento(
                    estado = if (dentro) "Afinado" else if (cents < 0) "Abaixo: aperte a corda" else "Acima: afrouxe a corda", dentro = dentro,
                    leitura = { OdLeitura(odFormatar(cents.toDouble(), 0, OdSinal.Sempre), unidade = "cents", largura = 3, cor = if (dentro) OdTema.cores.escalaDentro else OdTema.cores.texto) },
                    escala = {
                        OdEscalaLinear(cents, -50f, 50f, referencia = 0f, passoMenor = 5f, passoMaior = 25f, vibrarAoEntrar = true, faixas = listOf(
                            OdFaixa(-15f, -5f, OdTipoFaixa.Atencao), OdFaixa(-5f, 5f, OdTipoFaixa.Ok), OdFaixa(5f, 15f, OdTipoFaixa.Atencao),
                        ))
                    },
                )
            }
            celula {
                OdEstadoRecurso(OdTipoEstado.Permissao, "Precisa de permissão", "Para medir o ruído, o app precisa usar o microfone. Nada é gravado.",
                    acao = "Permitir microfone", aoAgir = { toasts.mostrar("Permissão concedida.") })
            }
            celula { OdBotao("Exportar leituras", { toasts.mostrar("Leituras exportadas.") }, icone = null, tipo = OdTipoBotao.Secundario) }
        }
    }
}
