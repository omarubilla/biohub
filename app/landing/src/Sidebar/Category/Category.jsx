import "./Category.css";
import Input from "../../components/Input";

function Category({ handleChange }) {
  return (
    <div>
      <h2 className="sidebar-title">Category</h2>

      <div>
        <label className="sidebar-label-container">
          <input onChange={handleChange} type="radio" value="" name="test" />
          <span className="checkmark"></span>All
        </label>
        <Input
          handleChange={handleChange}
          value="Ub Conjugation"
          title="Ub Conjugation"
          name="test"
        />

        <div className="subcategory">

        <Input
          handleChange={handleChange}
          value="E1s/E2s"
          title="E1s/E2s"
          name="test"
        />
        <Input
          handleChange={handleChange}
          value="Ubiquitin/UBLS"
          title="Ubiquitin/UBLS"
          name="test"
        />
      </div>


        <Input
          handleChange={handleChange}
          value="E3 Ligases"
          title="E3 Ligases"
          name="test"
        />
        <Input
          handleChange={handleChange}
          value="UB Deconjugation"
          title="UB Deconjugation"
          name="test"
        />

        <div className="subcategory">

        <Input
          handleChange={handleChange}
          value="Ubiquitinated Substrates"
          title="Ubiquitinated Substrates"
          name="test"
        />
        <Input
          handleChange={handleChange}
          value="Dubs"
          title="Dubs"
          name="test"
        />

        </div>

        <Input
          handleChange={handleChange}
          value="C-Terminal Derivatives"
          title="C-Terminal Derivatives"
          name="test"
        />

        <div className="subcategory">

        <Input
          handleChange={handleChange}
          value="Ubiquitin/UBL Derivatives"
          title="Ubiqutiin/UBL Derivatives"
          name="test"
        />
        <Input
          handleChange={handleChange}
          value="Dub-Inhibitors"
          title="Dub-Inhibitors"
          name="test"
        />

        </div>

        <Input
          handleChange={handleChange}
          value="Proteasome"
          title="Proteasome"
          name="test"
        />

        <div className="subcategory">

        <Input
          handleChange={handleChange}
          value="26S Proteasome"
          title="26S Proteasome"
          name="test"
        />
        <Input
          handleChange={handleChange}
          value="20S Immunoproteasome"
          title="20S Immunoproteasome"
          name="test"
        />
        <Input
          handleChange={handleChange}
          value="20S Proteasome"
          title="20S Proteasome"
          name="test"
        />
        <Input
          handleChange={handleChange}
          value="Proteasome-Substrates"
          title="Proteasome-Substrates"
          name="test"
        />
        <Input
          handleChange={handleChange}
          value="Kit"
          title="Kit"
          name="test"
        />

        </div>

        <Input
          handleChange={handleChange}
          value="TR-FRET"
          title="TR-FRET"
          name="test"
        />

        <div className="subcategory">

        <Input
          handleChange={handleChange}
          value="Cryptate Donors"
          title="Cryptate Donors"
          name="test"
        />
        <Input
          handleChange={handleChange}
          value="Acceptors"
          title="Acceptors"
          name="test"
        />
        <Input
          handleChange={handleChange}
          value="TR-FRET Kits"
          title="TR-FRET Kits"
          name="test"
        />

        </div>

        <Input
          handleChange={handleChange}
          value="Chains"
          title="Chains"
          name="test"
        />

        <div className="subcategory">

        <Input
          handleChange={handleChange}
          value="Di-Ubiquitin"
          title="Di-Ubiquitin"
          name="test"
        />
        <Input
          handleChange={handleChange}
          value="Tetra-Ubiquitin"
          title="Tetra-Ubiquitin"
          name="test"
        />
        <Input
          handleChange={handleChange}
          value="Penta-Ubiquitin"
          title="Penta-Ubiquitin"
          name="test"
        />
        <Input
          handleChange={handleChange}
          value="Tri-Ubiquitin"
          title="Tri-Ubiquitin"
          name="test"
        />
        </div>
      </div>
    </div>
  );
}

export default Category;
