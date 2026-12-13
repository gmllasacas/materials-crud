<template>
  <div>
    <div class="bg-body-light">
      <div class="content content-full">
        <div class="d-flex flex-column flex-sm-row justify-content-sm-between align-items-sm-center py-2 text-center text-sm-left">
          <div class="flex-sm-fill">
            <h1 class="h3 font-w700 mb-2">
              Productos
            </h1>
          </div>
          <div class="mt-3 mt-sm-0 ml-sm-3">
            <b-button variant="alt-primary" class="mr-1" href="javascript:void(0)" v-click-ripple v-b-modal.modal-block-popin>
              <i class="fa fa-plus-square mr-1"></i> Nuevo producto
            </b-button>
          </div>
        </div>
      </div>
    </div>

    <div class="content">
      <b-modal id="modal-block-popin" size="lg" body-class="p-0" hide-footer hide-header>
        <div class="block block-rounded block-themed block-transparent mb-0">
          <div class="block-header bg-primary-dark">
            <h3 class="block-title">Registrar producto</h3>
            <div class="block-options">
              <button type="button" class="btn-block-option" @click="$bvModal.hide('modal-block-popin')">
                <i class="fa fa-fw fa-times"></i>
              </button>
            </div>
          </div>
          <b-form @submit.stop.prevent="onSubmit">
            <div class="block-content font-size-sm">
              <b-row>
                <b-col lg="6">
                  <b-form-group label-for="codigo">
                    <template #label>
                      Código <span class="text-danger">*</span>
                    </template>
                    <b-form-input id="codigo" name="codigo" placeholder="" v-model="$v.form.codigo.$model" :state="$v.form.codigo.$dirty ? !$v.form.codigo.$error : null" aria-describedby="codigo-feedback"></b-form-input>
                    <b-form-invalid-feedback id="codigo-feedback">
                      Ingrese código
                    </b-form-invalid-feedback>
                  </b-form-group>
                </b-col>
                <b-col lg="6">
                  <b-form-group label-for="descripcion">
                    <template #label>
                      Descripción <span class="text-danger">*</span>
                    </template>
                    <b-form-input id="descripcion" name="descripcion" placeholder="" v-model="$v.form.descripcion.$model" :state="$v.form.descripcion.$dirty ? !$v.form.descripcion.$error : null" aria-describedby="descripcion-feedback"></b-form-input>
                    <b-form-invalid-feedback id="descripcion-feedback">
                      Ingrese descripción
                    </b-form-invalid-feedback>
                  </b-form-group>
                </b-col>
              </b-row>
            </div>
            <div class="block-content block-content-full text-right border-top">
              <b-button variant="alt-primary" class="mr-1" @click="$bvModal.hide('modal-block-popin')">Cancelar</b-button>
              <b-button variant="alt-primary" class="mr-1" @click="resetForm()">Limpiar</b-button>
              <b-button variant="primary" type="submit">Registrar</b-button>
            </div>
          </b-form>
        </div>
      </b-modal>

      <base-block rounded title="Listado de productos">
        <template #options>
          <button type="button" class="btn btn-outline-primary btn-sm">
            <download-csv
              :data="items"
              name="listado_productos.csv">
              Exportar a CSV
            </download-csv>
          </button>
        </template>
        <b-table responsive bordered striped hover table-class="table-vcenter" :items="items"></b-table>
      </base-block>
    </div>
  </div>
</template>

<script>
  import axios from 'axios';
  import { validationMixin } from 'vuelidate'
  import { required } from 'vuelidate/lib/validators'
  import JsonCSV from 'vue-json-csv'

  export default {
    mixins: [validationMixin],
    components: {
      'downloadCsv': JsonCSV
    },
    data() {
      return {
        items: [],
        form: {
          codigo: null,
          descripcion: null
        }
      }
    },
    validations: {
      form: {
        codigo: {
          required
        },
        descripcion: {
          required
        }
      }
    },
    methods: {
      datetimeSimple(datetime, option) {
        let date_ob = new Date(datetime);
        let date = ("0" + date_ob.getDate()).slice(-2);
        let month = ("0" + (date_ob.getMonth() + 1)).slice(-2);
        let year = date_ob.getFullYear();
        let hours = date_ob.getHours();
        let minutes = date_ob.getMinutes();
        if (option == 'date') return year + "-" + month + "-" + date;
        if (option == 'time') return hours + ":" + minutes;
      },
      toast(title, content, variant = null, append = false, toaster = 'b-toaster-top-right', autoHideDelay = 5000) {
        this.$bvToast.toast(content, {
          title: title,
          toaster: toaster,
          variant: variant,
          autoHideDelay: autoHideDelay,
          appendToast: append
        })
      },
      fetchItems() {
        let apiUrl = process.env.VUE_APP_API_URL || 'http://localhost:3000/api';
        axios.get(`${apiUrl}/productos`).then((response) => {
          this.items = [];
          response.data.forEach(item => {
            this.items.push({
              id: item.id,
              codigo: item.codigo,
              descripcion: item.descripcion,
              fecha_registro: this.datetimeSimple(item.createdAt, 'date'),
              hora_registro: this.datetimeSimple(item.createdAt, 'time')
            });
          });
        });
      },
      resetForm() {
        this.form = {
          codigo: null,
          descripcion: null
        };

        this.$nextTick(() => {
          this.$v.$reset();
        });
      },
      onSubmit() {
        this.$v.form.$touch();

        if (this.$v.form.$anyError) {
          return
        }
        let apiUrl = process.env.VUE_APP_API_URL || 'http://localhost:3000/api';
        axios.post(`${apiUrl}/productos`, this.form)
          .then((response) => {
            if (response.status == 200) {
              this.fetchItems();
              this.toast('Información', 'Registro correcto', 'success');
              this.$bvModal.hide('modal-block-popin');
              this.resetForm();
            }
          })
          .catch((error) => {
            this.toast('Error', 'Ocurrió un problema al registrar', 'danger');
            console.log(error);
          });
      }
    },
    mounted() {
      this.fetchItems();
    }
  }
</script>
